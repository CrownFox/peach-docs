# Canvas

A canvas is where you lay out a screen of your game by placing [components](/components/) on it, such as buttons, pictures, and text. Opening a [menu](/assets/menu), [scene](/assets/scene), or [composite](/assets/composite) shows its canvas in a tab.

![The Main Menu canvas with the New Game button selected, its layer highlighted in the Layers panel on the left, and its settings in the inspector](/images/menu-canvas.png)

## Add a component

1. Right-click the canvas and choose **Add**.
2. Point to a group: **Graphics**, **Input**, **Layout**, or **Physics**.
3. Click the component you want.

The new component is selected, and goes into the [current layer folder](/editor/layers#where-new-components-go). A scene canvas does not offer **Scene viewer**. To add a component inside a frame, right-click the frame or a component already in it. See [Components](/components/) for what each one does.

## Select components

The left mouse button selects and edits.

- Click a component to select it. You can also click its row in the [Layers panel](/editor/layers#select-layers).
- Hold **Shift** or **Ctrl** (Cmd on a Mac) and click a component on the canvas to add it to the selection or take it out.
- Drag from empty space, on the canvas or around it, to draw a selection box. Every visible component the box touches is selected. Hold **Shift** or **Ctrl** to add to the current selection. A box that touches a frame selects the frame, which brings its contents with it.
- Press **Ctrl+A** to select all components. While you edit a [Z field](/components/z-field), it selects the components in the field.
- Click empty space or press **Escape** to clear the selection.

Canvas clicks, selection boxes, and **Ctrl+A** skip components that are [hidden](/editor/layers#hide-layers) or [locked](/editor/layers#lock-layers) in the Layers panel.

A component that covers the whole canvas, such as a background, acts as empty space for dragging until you select it. Click it to select it. Drag across it to draw a selection box, which picks up the background only when the box encloses it. Once the background is selected, dragging it moves it.

## Move and resize

- Drag a component to move it. Dragging any selected component moves the whole selection.
- Press an arrow key to move the selection by 1 pixel, or **Shift+arrow** to move it by the grid size.
- Drag one of the eight handles around a component to resize it. The handles appear when exactly one component is selected.

You can also type values for **X**, **Y**, **Width**, and **Height** in the inspector. A component may extend past the edge of the canvas or sit entirely outside it. A frame positions the components inside it, so you cannot drag them to a new place, and they stay in place when you move a group. Locked components also stay in place.

While resizing, hold **Ctrl** (Cmd on a Mac) to keep the proportions, or **Alt** to resize around the center.

## Edit several components together

Select two or more components, or a [layer folder](/editor/layers#organize-with-folders), to change them all from the inspector.

| Control | What it does |
| --- | --- |
| **X**, **Y**, **Width**, **Height** | Shows the shared value, or **Mixed** when the values differ. Type a number to give it to every selected component. |
| **Visible** | Turns the setting on or off for all of them. A partly filled box means some are on and some are off. |
| **Align** | **Left**, **Center**, **Right**, **Top**, **Middle**, and **Bottom** line the components up on that edge or center line of the area they cover together. Needs two or more components. |
| **Distribute** | **Horizontal** and **Vertical** make the gaps between components equal. The two at the ends stay where they are. Needs three or more. |
| **Group** | Puts the selected components in a new folder. |
| **Ungroup** | Shown for a folder. Removes the folder and keeps its contents. |
| **Duplicate**, **Delete** | Copies or removes the selection. |

These fields leave locked components as they are, and the inspector says how many are locked. A Z field has no position or size, so **X**, **Y**, **Width**, **Height**, **Align**, and **Distribute** leave it alone. **Align** and **Distribute** also leave the components inside a frame where the frame puts them.

## Order, copy, and delete

The [Layers panel](/editor/layers#change-the-drawing-order) shows the component drawn in front at the top. Drag a row there to change the order. **Ctrl+[** and **Ctrl+]** move the selected components backward and forward, and with one component selected the inspector also has **Forward** and **Backward** buttons.

Each of these actions applies to every selected component. **Cut** and **Delete** leave locked components in place. Use the keys, or right-click a component and choose from the menu. **Paste** also appears when you right-click empty space after copying.

| Action | Keys |
| --- | --- |
| **Cut** | **Ctrl+X** |
| **Copy** | **Ctrl+C** |
| **Paste** | **Ctrl+V** |
| **Duplicate** | **Ctrl+D** |
| **Delete** | **Delete** or **Backspace** |

Deleting takes effect immediately, without a confirmation. Press **Ctrl+Z** to bring the components back. See [Undo and redo](/editor/window#undo-and-redo).

### Paste components

The pasted components are selected. Each time you paste the same copy, it lands a step further down and to the right.

- A component returns to the frame or [Z field](/components/z-field) it came from when the canvas has it. While you are editing a Z field, pasted components go into that field.
- Other pasted components go into the [current layer folder](/editor/layers#where-new-components-go).
- You can paste into another menu, scene, or composite. The first paste there keeps the original position.
- A pasted component keeps its name and script id when they are free where it is pasted: inside the same frame, or on the canvas and in its Z fields. Otherwise it gets new ones.
- A component that the canvas cannot hold is left out, such as a scene viewer pasted into a scene.

Copied components stay available until you open another project.

## Line things up

The bar under the canvas has a grid for lining components up.

| Setting | What it does | Default |
| --- | --- | --- |
| **Grid** | The spacing of the grid, in pixels. | 16 |
| **Snap** | Shows the grid, and makes moving and resizing line up with it. Values you type are rounded to it too. | Off |

Hold **Shift** while you move or resize to line up with other components. The edges and center of your component stick to the edges and centers of other visible components and of the canvas, and a line shows each match. The grid is ignored while you do this.

When you move a group, the component you drag lines up with the grid or the guides, and the others keep their places around it.

**Shift**, **Ctrl**, and **Alt** can be combined. A [tilemap](/components/tilemap) is resized in whole tiles. Holding **Shift** by itself lets its edge leave the tile steps to meet a guide.

## Change the canvas size

Type a **Width** and **Height** in the bar under the canvas, or drag the handle at the canvas's bottom right corner. A new canvas is 880 by 495 pixels. The smallest size is 320 by 180 for a menu, and 32 by 32 for a scene or composite.

A composite also has **Origin X** and **Origin Y**. These choose the point of the composite that sits at the **X** and **Y** of each placed copy. `0` and `0` is the top left corner.

## Zoom and pan

- Turn the mouse wheel to zoom toward the pointer. Over a part of the canvas that has its own scrollbar, the wheel scrolls that part.
- Drag with the middle mouse button to move the view. You can start the drag anywhere, including on a component.
- Double-click the middle mouse button to return to 100%.
- Press **Ctrl+0** to fit the canvas in the view, or **Ctrl+1** for 100%.

## The canvas toolbar

The bar above the canvas holds settings for the whole menu, scene, or composite.

- **Set as entry point** (menus) makes this the menu the game starts on. The button then reads **Entry point**.
- **Persistent** (scenes) keeps the scene's script values, and the changes scripts make to its components, when the menu changes. Restarting the game resets them.
- The script field gives the menu, scene, or composite its own [script](/assets/script) or [schematic](/assets/schematic).

## Related

- [Layers](/editor/layers)
- [Menu](/assets/menu)
- [Scene](/assets/scene)
- [Composite](/assets/composite)
- [Components](/components/)
