import { DomEventProxy } from '@flexent/dom';
import { init } from '@flexent/init-decorator';
import { dependency } from 'mesh-ioc';

import { CanvasEvents } from './CanvasEvents.js';
import { CanvasViewport } from './CanvasViewport.js';

export class CanvasPan {

    private viewport = dependency(this, CanvasViewport);
    private events = dependency(this, CanvasEvents);

    private windowEvents?: DomEventProxy;

    @init()
    init() {
        this.events.unmounted.on(() => this.stopPanning());
    }

    onMouseDown(ev: MouseEvent) {
        const viewportEl = this.viewport.viewportEl;
        if (ev.button !== 1 || !viewportEl || this.windowEvents) {
            return;
        }
        ev.preventDefault();
        this.windowEvents = new DomEventProxy(viewportEl.ownerDocument.defaultView ?? window);
        this.windowEvents.add('mousemove', event => this.onMouseMove(event as MouseEvent));
        this.windowEvents.add('mouseup', event => this.onMouseUp(event as MouseEvent));
    }

    stopPanning() {
        this.windowEvents?.removeAll();
        this.windowEvents = undefined;
    }

    private onMouseMove(ev: MouseEvent) {
        this.viewport.scrollBy(-ev.movementX, -ev.movementY);
    }

    private onMouseUp(ev: MouseEvent) {
        if (ev.button === 1) {
            this.stopPanning();
        }
    }

}
