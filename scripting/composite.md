# Composite copy

A [composite](/assets/composite) is a group of components that you build once and place on menus and scenes. Each placed copy, called a [composite slot](/components/composite-slot) in the editor, runs the composite's script on its own, with its own variables and its own changes. Use the composite's script for behavior that every copy shares.

## self and parent

In the composite's script, `self` is the placed copy and `parent` is the menu, scene, composite, or frame that holds it. Other scripts reach a copy by the slot's script id, and reach the components inside it through the copy:

```lua
game.currentMenu.card.title.text = "Sword"
```

## Properties

| Name | What it is |
| --- | --- |
| `type` | `"composite"`. Read only. |
| `name` | The name of the composite slot. Read only. |
| `x`, `y` | The position of the composite's origin, in pixels of what holds it. Inside a frame, reading these gives the position the frame chose. |
| `width`, `height` | The size of the copy. |
| `visible` | `false` hides the copy and everything in it. |
| `enabled` | `false` stops clicks and pointer events on everything inside the copy, and turns off its colliders. |
| `color` | A tint such as `"#ff8800"`. `"#ffffff"` leaves the colors unchanged. |
| `z` | The drawing order, when the copy is inside a [Z field](/components/z-field). |
| `new` | Creates components inside this copy. See [new](/scripting/new). |
| A script id | The component with that script id inside the composite. |

`setPosition(row, column)` moves a copy inside a [grid frame](/components/grid-frame) to another cell. Call it with a colon, as in `self:setPosition(2, 3)`.

`remove()` removes a copy that a script added with `new`. `collisionAt(x, y, tags)` and `getMousePosition()` work as they do on a [menu](/scripting/menu#methods), measured in the pixels of the composite's own canvas. Call these three with a colon.

To give each copy its own settings in the inspector, such as a title, see [Script properties](/scripting/properties).

## Events

The composite's script can use `onLoad()`, `onShow()`, `onUpdate(dt)`, and the four pointer events. `onLoad` and `onShow` run when the menu holding the copy opens. All events still run for a hidden copy, except the pointer events.

## Example

This script gives every copy a title and counts how often that copy is clicked. Put it in the composite's script. The composite needs a label with the script id `title`.

```lua
---@property heading string "Heading"
clicks = 0

function onLoad()
  self.title.text = heading
end

function onMouseDown()
  clicks = clicks + 1
  self.title.text = heading .. " (" .. clicks .. ")"
end
```

Place two copies on a menu and type a different **Heading** for each in the inspector. Each copy counts its own clicks.

## Related

- [Composite asset](/assets/composite)
- [Composite slot](/components/composite-slot)
- [Names](/scripting/names)
