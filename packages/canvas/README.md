# @nightshadeui/canvas

An infinite canvas for Vue 3: pan, zoom, a dotted grid, and objects you can select, move and resize, snapped to the grid.

```bash
npm i @nightshadeui/canvas
```

```html
<CanvasView :canvas="canvas">
    <CanvasObject
        v-model:pos="node.pos"
        objectId="node"
        :canvas="canvas"
        resizable="both"
        snapToGrid>
        …
    </CanvasObject>
</CanvasView>
```

```ts
import { CanvasController } from '@nightshadeui/canvas';

const canvas = new CanvasController();
```

`CanvasController` holds the viewport, selection, zoom and pan; positions are in grid cells. Its look is a set of `--CanvasView-*` variables, defaulted from Nightshade's roles.

Each canvas owns its viewport and selection. Mounted canvases in the same window share one native input listener set and dispatch each gesture once.

A Flexent frontend app already owns an `InputStateManager`. Pass its mesh when creating a canvas. The app starts input on client mount and releases it on unmount.

```ts
const canvas = new CanvasController({}, app.mesh);
```

If the parent mesh has no `InputStateManager`, the canvas registers one in its own mesh and mounts and unmounts it with the viewport.
