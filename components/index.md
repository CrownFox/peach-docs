# Components

A component is one item placed on a canvas, such as a button, a picture, or a line of text. A canvas is the editing area of a [menu](/assets/menu), a [scene](/assets/scene), or a [composite](/assets/composite). You build the screens of your game by adding components to a canvas, arranging them, and giving some of them [scripts](/assets/script) or [schematics](/assets/schematic).

This page covers what components have in common. Each component also has its own page.

## Kinds of components

The groups below match the groups in the canvas **Add** menu.

**Graphics**

| Component | What it is |
| --- | --- |
| [Image](/components/image) | A picture. |
| [Sprite](/components/sprite) | An animated picture. |
| [Panel](/components/panel) | A resizable box drawn from a panel asset. |
| [Label](/components/label) | A short piece of text the player reads. |
| [Meter](/components/meter) | A bar that shows how full something is, such as health. |
| [Tile](/components/tile) | One picture cut from a tileset. |
| [Tilemap](/components/tilemap) | A grid of tiles, such as a floor or a map. |
| [Text Block](/components/text-block) | A longer passage of text that can scroll. |

**Input**

| Component | What it is |
| --- | --- |
| [Button](/components/button) | Something the player clicks. |
| [Text](/components/text) | A single line the player types into. |
| [Text area](/components/text-area) | A box the player types several lines into. |
| [Toggle](/components/toggle) | An on and off choice. |
| [Toggle group](/components/toggle-group) | A list of options the player can tick. |
| [Slider](/components/slider) | A number the player sets by dragging. |
| [Dropdown](/components/dropdown) | A list the player picks one option from. |

**Layout**

| Component | What it is |
| --- | --- |
| [Composite](/components/composite-slot) | A placed copy of a composite asset. |
| [Scene viewer](/components/scene-viewer) | A window that shows part of a scene. |
| [Page viewer](/components/page-viewer) | Shows a page from a book. |
| [Z field](/components/z-field) | A group whose components are ordered by a number. |
| [Vertical Frame](/components/vertical-frame) | Arranges its components from top to bottom. |
| [Horizontal Frame](/components/horizontal-frame) | Arranges its components from left to right. |
| [Grid Frame](/components/grid-frame) | Arranges its components in rows and columns. |

**Physics**

| Component | What it is |
| --- | --- |
| [Collider](/components/collider) | An area, unseen in the game, that scripts test for overlaps. |

## Add and arrange components

Right-click the canvas, choose **Add**, pick a group, and click a component. It appears at a standard position and size, and you then drag it where you want it. A scene canvas does not offer **Scene viewer**. To put a component inside a frame, right-click the frame or something already in it.

Click a component to select it. Drag it to move it, or drag one of its handles to resize it. To work with several at once, drag a selection box around them or Shift-click each one. [Canvas](/editor/canvas) describes selecting, copying, the grid, snapping, and alignment guides.

The [Layers panel](/editor/layers), below the project tree, lists the components with the one drawn in front at the top. To change the drawing order, drag a row in the panel, or use **Forward** and **Backward** in the inspector. The panel can also group components into folders, and hide or lock them while you edit. With several components selected, the inspector can [edit, align, and space them together](/editor/canvas#edit-several-components-together).

| To do this | Use |
| --- | --- |
| Duplicate the selected components | Right-click and choose **Duplicate**, or press Ctrl+D (Cmd+D on a Mac). |
| Copy, cut, and paste them | Right-click and choose **Copy**, **Cut**, or **Paste**, or press Ctrl+C, Ctrl+X, or Ctrl+V (Cmd on a Mac). |
| Delete them | Right-click and choose **Delete**, or press the Delete or Backspace key. |
| Move them by one pixel | Press an arrow key. Hold Shift to move by the canvas's grid size. |
| Move them backward or forward | Press Ctrl+[ or Ctrl+] (Cmd on a Mac). |
| Undo a change | Press Ctrl+Z (Cmd+Z on a Mac). See [Undo and redo](/editor/window#undo-and-redo). |

## Shared fields

Select a component to edit it in the inspector. The screenshot shows the inspector for a button.

![Inspector for a selected button, showing Name, Script id, the script field, position and size, Reset size, Color, Visible, the Forward, Backward, and Delete buttons, and the button's own fields](/images/inspector-button.png)

| Field | What it does |
| --- | --- |
| **Name** | The name shown in the Layers panel. Scripts can read it as `self.name`. |
| **Script id** | The name scripts use to reach this component, such as `play`. It is empty at first. Use letters, numbers, and underscores, and start with a letter or underscore. `new` and `parent` are reserved. Each id must be different from the others on the canvas and in its Z fields, or from the others inside the same frame. Moving a component into or out of a frame renames its id if that id is already used there. See [Script ids](/scripting/names#script-ids). |
| Script field | Gives the component a script or schematic. It reads **No script** until you do. See [Give a component a script](#give-a-component-a-script). |
| **X**, **Y** | Where the top left corner of the component sits, in canvas pixels measured from the canvas's top left. |
| **Width**, **Height** | The size in canvas pixels. A negative width flips the component left to right, and a negative height flips it top to bottom. |
| **Reset size** | Returns the size to that of the artwork. Images, buttons, panels, sprites, tiles, and composites have this button. |
| **Color** | A tint laid over the component. White (the default) leaves it unchanged. |
| **Visible** | On by default. A hidden component is not drawn and cannot be clicked. |
| **Enabled** | On by default. Turning it off stops the player from using the component. Buttons, sprites, composites, and colliders have this checkbox. Scripts can set `enabled` on other components too. |

Some components treat position and size differently:

- For a [sprite](/components/sprite) or a [composite](/components/composite-slot), **X** and **Y** place its origin, a point chosen in the asset.
- A [Z field](/components/z-field) has no position or size. Each component inside it has an extra **Z** field that sets its drawing order.
- A frame positions the components inside it, so you cannot edit their **X** and **Y**. The frame can also control their size.

### Text and panel fields

Components that show text have these fields:

| Field | What it does |
| --- | --- |
| **Font** | Arial (the default), Verdana, Trebuchet MS, Georgia, Times New Roman, Courier New, or Segoe UI. |
| **Font size** | The height of the text in pixels, from 1 to 999. |
| **Text color** | The color of the text. White by default. |

Labels, meters, text blocks, text inputs, toggles, and several others also have a **Panel** field. Choose a [panel asset](/assets/panel) to draw it behind the component. **Clear** removes it.

## Give a component a script

Click the script field. The **Script** and **Schematic** entries each let you create one for this component alone, or select an asset that several components can share. A [script](/assets/script) is written in Lua. A [schematic](/assets/schematic) is built from connected nodes.

Inside a component's script, `self` is that component and `parent` is the canvas or frame holding it. Other scripts reach the component by its script id. For example, this code in a menu's script changes the text of the button whose script id is `play` when the menu opens:

```lua
function onLoad()
  self.play.text = "Continue"
end
```

A script can also add settings of its own to the inspector. See [Script properties](/scripting/properties).

## Shared Lua properties

Every component has these, except where noted.

| Name | What it does |
| --- | --- |
| `type`, `name` | The kind of component, such as `"button"`, and its name. Read only. |
| `x`, `y`, `width`, `height` | Position and size in canvas pixels. A frame may refuse changes to the components it arranges. A Z field has none of these. |
| `visible` | `false` hides the component. |
| `color` | The tint, written as `"#ff8800"`. `"#ffffff"` leaves the component unchanged. This is separate from **Text color**. |
| `enabled` | `false` stops the player from using the component. |
| `z` | The drawing order of a component inside a Z field. Higher numbers draw in front. |
| `remove()` | Removes a component that a script added with [`new`](/scripting/new). |
| `setPosition(row, column)` | Moves a component to another cell of a [grid frame](/components/grid-frame). Call it with a colon. |

Changes made by a script last for the current visit to the menu and leave your saved project as it is. Opening the menu again with `game.openMenu` starts from the inspector values. Setting `x`, `y`, `width`, `height`, `visible`, `color`, or `enabled` to `nil` also returns it to the inspector value.

## Events

An event is a function you write in a component's script. The game calls it when something happens.

| Event | Components | Runs when |
| --- | --- | --- |
| `onLoad()` | All | The menu opens. |
| `onInteract()` | Button, image, sprite | The player clicks it. |
| `onChange()` | Text, text area, toggle, toggle group, slider, dropdown, page viewer | The player changes its value. A change made by a script does not run it. |
| `onMouseDown()`, `onMouseUp()`, `onMouseEnter()`, `onMouseLeave()` | All except colliders and Z fields | The pointer presses, releases, moves onto, or moves off it. |
| `onFrame`, `onFrameEvent`, `onLoop`, `onFinish` | Sprite | Its animation plays. |

The four pointer events go to the visible, enabled component in front under the pointer, then to whatever holds it, ending with the menu.

A click passes through a label, panel, meter, tile, or tilemap to a button, image, or sprite behind it, so `onInteract` still runs there. An input, such as a text box or a toggle, or a scrolling text block in front does block the click.

## Related

- [Canvas](/editor/canvas)
- [Layers](/editor/layers)
- [Names](/scripting/names)
- [Events](/scripting/events)
- [New components from a script](/scripting/new)
