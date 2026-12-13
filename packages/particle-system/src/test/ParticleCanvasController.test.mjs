import assert from 'node:assert/strict';
import { test } from 'node:test';

import { ParticleCanvasController, ParticleSystemController } from '@nightshadeui/particle-system';

class TestObserver {

    observe() {}
    disconnect() {}

}

test('removing a particle layer releases only that canvas’s event group', t => {
    const frames = new Map();
    let nextId = 0;
    globalThis.ResizeObserver = TestObserver;
    globalThis.IntersectionObserver = TestObserver;
    globalThis.requestAnimationFrame = callback => {
        frames.set(++nextId, callback);
        return nextId;
    };
    globalThis.cancelAnimationFrame = id => frames.delete(id);
    t.after(() => {
        delete globalThis.ResizeObserver;
        delete globalThis.IntersectionObserver;
        delete globalThis.requestAnimationFrame;
        delete globalThis.cancelAnimationFrame;
    });

    function flushFrames() {
        const callbacks = [...frames.values()];
        frames.clear();
        for (const callback of callbacks) {
            callback(performance.now());
        }
    }

    const controller = new ParticleSystemController({ isPaused: true });
    function mountCanvas() {
        const canvas = new ParticleCanvasController();
        canvas.setOptions({ pixelRatio: 1 });
        canvas.setLayers([{ controller, draw() {} }]);
        canvas.mount({
            getBoundingClientRect: () => ({ width: 100, height: 100 }),
            getContext: () => null,
        });
        return canvas;
    }

    const left = mountCanvas();
    const right = mountCanvas();
    flushFrames();
    controller.updated.emit();
    assert.equal(frames.size, 2);
    flushFrames();

    left.setLayers([]);
    flushFrames();
    for (const event of [controller.started, controller.resumed, controller.updated]) {
        event.emit();
        assert.equal(frames.size, 1);
        flushFrames();
    }
    right.setLayers([]);
    flushFrames();
    controller.updated.emit();
    assert.equal(frames.size, 0);
    left.unmount();
    right.unmount();
});
