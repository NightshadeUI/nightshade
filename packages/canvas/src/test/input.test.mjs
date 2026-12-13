import assert from 'node:assert/strict';
import { getEventListeners } from 'node:events';
import { afterEach, beforeEach, test } from 'node:test';

import { InputStateManager as FlexentInput } from '@flexent/dom';
import { init } from '@flexent/init-decorator';
import { CanvasController, InputStateManager as CanvasInput } from '@nightshadeui/canvas';
import { InputStateManager } from '@nightshadeui/util/dom';
import { Mesh } from 'mesh-ioc';
import { reactive, watch } from 'vue';

class TestMouseEvent extends Event {

    constructor(type, { bubbles, cancelable, ...fields }) {
        super(type, { bubbles, cancelable });
        Object.assign(this, fields);
    }

}

class TestWindow extends EventTarget {

    get [Symbol.toStringTag]() {
        return 'Window';
    }

    Node = TestElement;
    Element = TestElement;
    MouseEvent = TestMouseEvent;
    CustomEvent = CustomEvent;
    innerWidth = 1280;
    innerHeight = 800;
    document = { defaultView: this };

    send(type, target, fields = {}) {
        const event = new TestMouseEvent(type, { button: 0, pageX: 0, pageY: 0, ...fields });
        Object.defineProperty(event, 'target', { value: target });
        this.dispatchEvent(event);
    }

}

class TestElement extends EventTarget {

    get [Symbol.toStringTag]() {
        return 'HTMLElement';
    }

    constructor(view = window, parent = null) {
        super();
        this.ownerDocument = view.document;
        this.parent = parent;
    }

    contains(target) {
        return target === this || (!!target.parent && this.contains(target.parent));
    }

    closest() {
        return null;
    }

    scrollTo({ left, top }) {
        this.scrollLeft = left;
        this.scrollTop = top;
    }

    getBoundingClientRect() {
        return { left: 0, top: 0, right: 320, bottom: 200 };
    }

}

let window;
beforeEach(() => {
    window = new TestWindow();
    globalThis.window = window;
    globalThis.getComputedStyle = () => ({ getPropertyValue: () => '' });
});

afterEach(() => {
    delete globalThis.window;
    delete globalThis.getComputedStyle;
});

test('default canvases dispatch once, observe the same input and keep selection local', () => {
    const left = new CanvasController({ autoCenter: false });
    const right = new CanvasController({ autoCenter: false });
    const leftEl = new TestElement();
    const rightEl = new TestElement();
    const events = [];
    for (const type of ['uiclick', 'uiactivate']) {
        rightEl.addEventListener(type, ev => events.push(ev.type));
    }
    left.mount(leftEl);
    right.mount(rightEl);
    right.mount(rightEl);
    assert.equal(getEventListeners(window, 'mousedown').length, 1);
    assert.equal(getEventListeners(window, 'resize').length, 2);

    left.selection.selectSingle('node');
    assert.deepEqual(right.selection.getSelectedIds(), []);
    const positions = [];
    const stop = watch(() => right.inputStateManager.lastMousePos.x, x => positions.push(x), { flush: 'sync' });
    window.send('mousedown', rightEl, { pageX: 24 });
    assert.equal(left.inputStateManager.lmbPressed, true);
    window.send('mouseup', rightEl, { pageX: 24 });
    assert.deepEqual(positions, [24]);
    stop();
    assert.deepEqual(events, ['uiclick', 'uiactivate']);

    left.unmount();
    left.unmount();
    window.send('keydown', rightEl, { key: 'Enter', ctrlKey: true });
    assert.deepEqual(events, ['uiclick', 'uiactivate', 'uiactivate']);
    assert.equal(right.inputStateManager.ctrlOrMetaKey, true);
    right.unmount();
    for (const type of ['mousedown', 'mousemove', 'mouseup', 'keydown', 'keyup', 'resize', 'scroll']) {
        assert.equal(getEventListeners(window, type).length, 0, type);
    }
});

test('a gesture survives a sibling closing and is cancelled when its own viewport closes', () => {
    const left = new CanvasController({ autoCenter: false });
    const right = new CanvasController({ autoCenter: false });
    const leftEl = new TestElement();
    const object = new TestElement(window, leftEl);
    const rightEl = new TestElement();
    left.mount(leftEl);
    right.mount(rightEl);
    const drags = [];
    for (const type of ['uidragstart', 'uidragmove', 'uidragend', 'uiclick']) {
        object.addEventListener(type, ev => drags.push(ev.type));
    }
    window.send('mousedown', object);
    window.send('mousemove', rightEl, { pageX: 10 });
    right.unmount();
    window.send('mousemove', leftEl, { pageX: 15 });
    window.send('mouseup', leftEl);
    assert.deepEqual(drags, ['uidragstart', 'uidragmove', 'uidragend']);

    right.mount(rightEl);
    window.send('mousedown', object);
    window.send('mousemove', rightEl, { pageX: 10 });
    left.unmount();
    window.send('mouseup', rightEl);
    assert.deepEqual(drags, ['uidragstart', 'uidragmove', 'uidragend', 'uidragstart']);
    right.unmount();
});

test('a canvas inherits app input and initializes only its own services', () => {
    assert.equal(CanvasInput, FlexentInput);
    assert.equal(InputStateManager, FlexentInput);
    const app = new Mesh('App');
    app.use(value => reactive(value));
    let appStarts = 0;
    class AppService {
        start() {
            appStarts++;
        }
    }
    init()(AppService.prototype, 'start');
    app.service(AppService).service(InputStateManager);
    const input = app.resolve(InputStateManager);
    const feature = new Mesh('Feature', app);
    const inherited = new CanvasController({ autoCenter: false }, feature);
    assert.equal(inherited.mesh.resolve(InputStateManager), input);
    feature.service(CanvasController);
    const managed = feature.resolve(CanvasController);
    assert.equal(feature.resolve('CanvasController'), managed);
    assert.equal(managed.mesh.parent, feature);
    assert.equal(managed.mesh.resolve(InputStateManager), input);
    managed.selection.selectSingle('managed');
    assert.deepEqual(inherited.selection.getSelectedIds(), []);
    assert.equal(appStarts, 0);

    const element = new TestElement();
    inherited.mount(element);
    assert.equal(getEventListeners(window, 'mousedown').length, 0);
    input.mount();
    const buttons = [];
    const stop = watch(() => inherited.inputStateManager.lmbPressed, value => buttons.push(value), { flush: 'sync' });
    window.send('mousedown', element);
    assert.equal(inherited.inputStateManager.lmbPressed, true);
    assert.deepEqual(buttons, [true]);
    stop();
    let clicks = 0;
    element.addEventListener('uiclick', () => clicks++);
    window.send('mouseup', element);
    assert.equal(clicks, 1);
    inherited.unmount();
    assert.equal(getEventListeners(window, 'mousedown').length, 1);
    input.unmount();
    assert.equal(getEventListeners(window, 'mousedown').length, 0);
});

test('a canvas with an empty parent registers and mounts input in its own mesh', () => {
    const parent = new Mesh('App');
    const canvas = new CanvasController({ autoCenter: false }, parent);
    const input = canvas.mesh.resolve(InputStateManager);
    assert.equal(parent.tryResolve(InputStateManager), undefined);
    assert.equal(getEventListeners(window, 'mousedown').length, 0);

    const element = new TestElement();
    canvas.mount(element);
    window.send('mousedown', element);
    assert.equal(input.lmbPressed, true);
    canvas.unmount();
    assert.equal(getEventListeners(window, 'mousedown').length, 0);
});

test('a canvas ends a move on drag end and on unmount', () => {
    const canvas = new CanvasController({ autoCenter: false });
    canvas.mount(new TestElement());
    const object = canvas.createObjectController('item');
    canvas.objectRegistry.register(object);
    const start = new TestMouseEvent('uidragstart', { pageX: 0, pageY: 0 });
    object.onUiDragStart(start);
    assert.equal(object.isMoving(), true);
    object.onUiDragEnd(new TestMouseEvent('uidragend', { pageX: 0, pageY: 0 }));
    assert.equal(object.isMoving(), false);
    object.onUiDragStart(start);
    assert.equal(object.isMoving(), true);
    canvas.unmount();
    assert.equal(object.isMoving(), false);
});

test('moving a viewport releases old input, pan listeners and scheduled centering', () => {
    const other = new TestWindow();
    const frames = new Set();
    other.requestAnimationFrame = fn => {
        frames.add(fn);
        return fn;
    };
    other.cancelAnimationFrame = fn => frames.delete(fn);
    const canvas = new CanvasController();
    const first = new TestElement(other);
    canvas.mount(first);
    assert.equal(frames.size, 1);
    assert.equal(getEventListeners(window, 'mousedown').length, 0);
    canvas.pan.onMouseDown(new TestMouseEvent('mousedown', { button: 1 }));
    assert.equal(getEventListeners(other, 'mousemove').length, 2);
    canvas.config.set({ autoCenter: false });
    canvas.mount(new TestElement());
    assert.equal(frames.size, 0);
    assert.equal(getEventListeners(other, 'mousemove').length, 0);
    assert.equal(getEventListeners(other, 'resize').length, 0);
    assert.equal(getEventListeners(window, 'mousedown').length, 1);
    canvas.unmount();
});
