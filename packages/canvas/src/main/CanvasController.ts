import { InputStateManager } from '@flexent/dom';
import { dependency, Mesh, MESH_REF } from 'mesh-ioc';
import { markRaw, reactive } from 'vue';

import { CanvasBoxSelect } from './CanvasBoxSelect.js';
import { CanvasConfig, CanvasConfigSpec } from './CanvasConfig.js';
import { CanvasEvents } from './CanvasEvents.js';
import { CanvasMove } from './CanvasMove.js';
import { CanvasObjectController } from './CanvasObjectController.js';
import { CanvasObjectRegistry } from './CanvasObjectRegistry.js';
import { CanvasPan } from './CanvasPan.js';
import { CanvasSelection } from './CanvasSelection.js';
import { CanvasSpace } from './CanvasSpace.js';
import { CanvasViewport } from './CanvasViewport.js';
import { CanvasZoom } from './CanvasZoom.js';

export class CanvasController {

    declare readonly [MESH_REF]?: Mesh;
    // Keep local dependencies in this mesh when a parent also connects the controller.
    readonly mesh = markRaw(new Mesh('Canvas'));
    boxSelect = dependency(this.mesh, CanvasBoxSelect);
    config = dependency(this.mesh, CanvasConfig);
    space = dependency(this.mesh, CanvasSpace);
    viewport = dependency(this.mesh, CanvasViewport);
    pan = dependency(this.mesh, CanvasPan);
    events = dependency(this.mesh, CanvasEvents);
    inputStateManager = dependency(this.mesh, InputStateManager);
    objectRegistry = dependency(this.mesh, CanvasObjectRegistry);
    selection = dependency(this.mesh, CanvasSelection);
    zoom = dependency(this.mesh, CanvasZoom);

    constructor(config: CanvasConfigSpec = {}, parentMesh = this[MESH_REF]) {
        this.mesh.connect(this);
        this.mesh.parent = parentMesh;
        this.mesh.use(_ => reactive(_));
        this.mesh.service(CanvasBoxSelect);
        this.mesh.service(CanvasViewport);
        this.mesh.service(CanvasPan);
        this.mesh.service(CanvasConfig);
        this.mesh.service(CanvasSpace);
        this.mesh.service(CanvasEvents);
        this.mesh.service(CanvasMove);
        this.mesh.service(CanvasObjectRegistry);
        this.mesh.service(CanvasSelection);
        this.mesh.service(CanvasZoom);
        if (!parentMesh?.getBinding(InputStateManager)) {
            this.mesh.service(InputStateManager);
        }
        this.config.set(config);
        // Source consumers can load the canvas without a decorator transform.
        this.mesh.resolve(CanvasPan).init();
        this.mesh.resolve(CanvasMove).init();
    }

    private get localInputStateManager() {
        return this.mesh.tryResolve(InputStateManager, false);
    }

    createObjectController(objectId: string) {
        return this.mesh.connect(new CanvasObjectController(objectId));
    }

    mount(viewportEl: HTMLElement) {
        if (this.viewport.viewportEl === viewportEl) {
            return;
        }
        if (this.viewport.viewportEl) {
            this.unmount();
        }
        this.viewport.mount(viewportEl);
        this.localInputStateManager?.mount(viewportEl.ownerDocument.defaultView ?? window);
        this.events.mounted.emit();
    }

    unmount() {
        const viewportEl = this.viewport.viewportEl;
        if (!viewportEl) {
            return;
        }
        this.inputStateManager.cancelGesture(viewportEl);
        this.boxSelect.stopSelecting();
        this.viewport.destroy();
        this.localInputStateManager?.unmount();
        this.events.unmounted.emit();
    }

}
