# Workspace

The workspace is the **Editor** tab. Images, audio, buttons, panels, and tilesets open here as windows, so you can see and edit several of them side by side. The **Properties** and **Input style** windows open here too.

![Workspace](/images/workspace.png)

## Open and close windows

Double-click an image, audio file, button, panel, or tileset in the [project tree](/editor/project-tree). To open **Properties** or **Input style**, click **Properties** or **Style** at the top of the tree.

Click the **×** in a window's title bar to close it. Closing a window keeps the asset in your project.

## Arrange windows

- Drag a window's title bar to move it.
- Drag an edge or corner to resize it.
- Click a window to bring it to the front.

While resizing, hold **Ctrl** (Cmd on a Mac) to keep the window's proportions, or **Alt** to resize around its center.

The arrow keys also move the focused window. See [Shortcuts](/shortcuts#editor-tab).

## Move several windows together

- Hold **Shift** or **Ctrl** (Cmd on a Mac) and click a window's title bar to add it to the selection or take it out.
- Drag from an empty part of the grid to draw a selection box. Every window the box touches is selected. Hold **Shift** or **Ctrl** to add to the current selection.
- Press **Ctrl+A** to select all windows, or **Escape** to clear the selection.

Drag the title bar of any selected window to move them all. The arrow keys move them by 1 pixel, and **Shift+arrow** by the grid size. To copy or delete the assets themselves, use the [project tree](/editor/project-tree).

## Grid and snap

The bar under the workspace has two settings for lining windows up:

| Setting | What it does | Default |
| --- | --- | --- |
| **Grid** | The spacing of the background grid, in pixels. | 16 |
| **Snap** | When checked, moving and resizing a window lines it up with the grid. | Off |

## Zoom and pan

- Turn the mouse wheel to zoom toward the pointer, from 10% to 1600%.
- Drag with the middle mouse button to move the view. You can start the drag anywhere, including over a window.
- Double-click the middle mouse button to return to 100%.
- Press **Ctrl+0** to fit all open windows in view, or **Ctrl+1** for 100%.

Over a part of a window that has its own scrollbar, the wheel and the middle-button drag scroll that part.

[Button](/assets/button) and [panel](/assets/panel) windows can show guide lines that split a picture into nine parts, so that it can be resized without distorting its corners. This is called a 9-panel. Over that picture, the wheel and middle mouse button zoom and pan the picture alone. To zoom the whole workspace, hold **Ctrl** and turn the wheel, or turn the wheel over an empty part of the grid.

## Related

- [Properties](/editor/properties)
- [Style](/editor/style)
- [Image](/assets/image)
- [Button](/assets/button)
