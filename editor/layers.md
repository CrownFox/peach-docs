# Layers

The **Layers** panel lists the components on the [menu](/assets/menu), [scene](/assets/scene), or [composite](/assets/composite) you have open. Use it to choose what draws in front, to select components that are hard to click, and to organize a busy canvas with folders, hiding, and locking.

A layer is one row in the panel: a component or a folder.

## Open it

Open a menu, scene, or composite. **Layers** appears on the left, below the [project tree](/editor/project-tree). Drag the divider between them to change their heights. Peach remembers the height.

![The Layers panel below the project tree, listing the Main Menu's title, buttons, and background panel, with the selected New Game button highlighted](/images/menu-canvas.png)

## Read the list

The top row draws in front, and each row draws over the rows below it. The game uses the same order.

| Part of a row | What it shows or does |
| --- | --- |
| Eye button | [Hides or shows](#hide-layers) the layer on the canvas. |
| Lock button | [Locks or unlocks](#lock-layers) the layer. |
| **▾** or **▸** | Closes or opens a folder, or a frame or Z field that has components in it. |
| Name | The name of the component or folder. A dimmed name means the layer is hidden in the editor. |
| **Visible off** | The component's **Visible** setting is off, so the game does not show it. |
| **Z** and a number | The [Z](/components/z-field#drawing-order) of a component inside a Z field. |
| Type | The kind of component. |

## Select layers

- Click a row to select it.
- **Ctrl**-click (Cmd on a Mac) a row to add it to the selection or take it out.
- **Shift**-click a row to select every row between it and the row you last clicked without **Shift**.
- Click a folder to select everything in it. The inspector then shows the [folder's settings](#folder-settings).

When you select a component on the canvas, the panel opens whatever holds it and scrolls to its row.

With several components selected, the inspector can [edit and align them together](/editor/canvas#edit-several-components-together).

## Change the drawing order

Drag a row to a new place. A line or an outline shows where it will land.

| Drop it on | Result |
| --- | --- |
| The top of a row | It goes above that row, in front of it. |
| The bottom of a row | It goes below that row, behind it. |
| The middle of a folder, frame, or Z field | It goes inside. |
| The empty space under the list | It goes to the back, outside every folder. |

Dragging one of several selected components moves them all. Drag a row out of a folder, frame, or Z field to take it out.

**Ctrl+[** moves the selection one step back, and **Ctrl+]** moves it one step forward. A component moves within its own folder, frame, or Z field, and passes a whole neighboring folder in one step. The **Forward** and **Backward** buttons in the inspector do the same for one component.

### Frames and Z fields

The components in a frame or Z field are listed under its row.

- A [vertical](/components/vertical-frame) or [horizontal frame](/components/horizontal-frame) places its components in list order, starting with the bottom row. Drag rows within the frame to rearrange them.
- A [grid frame](/components/grid-frame) places each component by its **Row** and **Column**. To move a component into a grid, drop it on the middle of the grid's row. It takes the first empty cell.
- Moving a component into a frame, out of a frame, or to another frame renames its [script id](/scripting/names#script-ids) when the destination already uses that id. For example, `play` becomes `play2`.
- A [Z field](/components/z-field) lists its components by **Z**, with the highest at the top. Drop a row beside one of them to give it the same **Z**. **Ctrl+[** and **Ctrl+]** trade the **Z** values of neighboring rows.

## Organize with folders

A layer folder keeps related components together, such as everything that makes up a title bar. The folder draws as one block: a layer above it draws in front of all of its contents, and a layer below it draws behind them all. Folders can hold other folders. They sit outside frames and Z fields, and can contain a whole frame or Z field.

### Create a folder

- Click **+ Folder** to add an empty folder in front of the selection. With nothing selected, it goes to the front of the canvas.
- Or right-click a row, or the empty space in the panel, and choose **New folder**.
- To put components in a new folder, select them and press **Ctrl+G**, or right-click and choose **Group into folder**. The folder takes the place of the front-most one. Components inside a frame or Z field stay where they are.

To put a component or another folder into an existing folder, drag its row onto the middle of the folder's row.

### Work with a folder

| To do this | Use |
| --- | --- |
| Open or close it | Click **▾** or **▸**. |
| Rename it | Double-click its name, press **F2**, or right-click and choose **Rename**. Press **Enter** to keep the name or **Escape** to cancel. |
| Move it | Drag its row, or press **Ctrl+[** or **Ctrl+]**. |
| Duplicate it and its contents | Press **Ctrl+D**, or right-click and choose **Duplicate**. |
| Remove the folder and keep its contents | Press **Ctrl+Shift+G**, or right-click and choose **Ungroup**. This also works with a component in the folder selected. |
| Delete it and its contents | Press **Delete**, or right-click and choose **Delete**. |

Renaming by double-click, **F2**, or the right-click menu also works on a single component.

A locked folder cannot be ungrouped or deleted. A folder with a locked component in it cannot be deleted until you unlock the component.

### Where new components go

New and pasted components go into the current folder, at its front. The current folder is the folder you have selected, or the folder of the selected component. A bar at the left of its row marks it. To add components outside every folder, first select a component that is outside them.

A component you add inside a frame or Z field goes into that frame or field.

A component added to a hidden or locked folder is hidden or locked along with it.

### Folder settings

Select a folder to edit it in the inspector.

| Field | What it does |
| --- | --- |
| **Folder** | The folder's name. |
| **Hidden in the editor** | Hides everything in the folder on the canvas. |
| **Locked** | Locks everything in the folder. |

The inspector also shows how many components the folder holds, and the [fields for editing them together](/editor/canvas#edit-several-components-together).

## Hide layers

Click a layer's eye to hide it on the canvas, and click it again to show it. Hidden layers are skipped by canvas clicks, selection boxes, and **Ctrl+A**. You can still select one in the panel.

**Alt**-click an eye to show only that layer. Peach hides the layers beside it, and the layers beside each folder, frame, or Z field that holds it. **Alt**-click the same eye again to show all of those layers.

Hiding is for your convenience while you edit. To hide a component in the game, clear its **Visible** setting.

## Lock layers

Click a layer's lock to protect it, such as a background that you keep dragging by mistake. On the canvas, clicks pass through a locked component to whatever is behind it, and selection boxes and **Ctrl+A** skip it. It cannot be moved, resized, cut, or deleted, and the order keys leave it where it is. A frame or Z field with a locked component inside is also kept when you cut or delete.

To look at a locked component's settings, select its row. The inspector shows them as read only. You can still rename it, copy or duplicate it, and drag its row in the panel.

Hiding or locking a folder, frame, or Z field applies to everything inside it. You can also right-click a row and choose **Hide**, **Show**, **Lock**, or **Unlock**.

## What is saved

Folders, hiding, and locking are saved with the menu, scene, or composite, and [undo and redo](/editor/window#undo-and-redo) cover them. For each project, Peach also remembers which folders, frames, and Z fields are open in the panel. Opening and closing them is outside undo.

Folders, hiding, and locking affect the editor only. The game, your scripts, and exported games work with the components and their drawing order.

## Related

- [Canvas](/editor/canvas)
- [Components](/components/)
- [Shortcuts](/shortcuts#canvas)
