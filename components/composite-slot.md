# Composite slot

A composite slot places a copy of a [composite](/assets/composite) on a menu, a scene, or another composite. Use it to build a group of components once, such as a health bar or an inventory entry, and reuse it wherever you need it.

## Add it to a canvas

Right-click the canvas and choose **Add** > **Layout** > **Composite**. Then choose a composite in the **Composite** field. The slot takes the size of the composite's canvas.

Clicking the slot on the canvas selects the whole copy. To change what is inside, open the composite. Changes there apply to every copy.

## Inspector fields

A composite slot has the [shared fields](/components/) and these:

| Field | What it does |
| --- | --- |
| **Composite** | The composite to copy. A composite cannot contain itself, directly or through other composites. |
| **Enabled** | On by default. When off, the player cannot use anything inside the copy, and its [colliders](/components/collider) are off. |
| **Open composite** | Opens the chosen composite in its own tab. |
| Script properties | Settings that the composite's script adds, so that each copy can have its own values. See [Script properties](/scripting/properties). |

Some shared fields work in a particular way on a slot:

- **X** and **Y** place the composite's origin, the point you set on the composite's canvas.
- **Width** and **Height** set the space for the copy. The composite is scaled to fit inside it, keeps its proportions, and is centered.
- **Color** tints everything inside, and **Visible** hides everything inside.

A slot has no script field. The script belongs to the composite, and each copy runs it separately with its own variables.

## Lua

In the composite's script, `self` is the copy and `parent` is what holds it. From elsewhere, reach the copy by its script id, and reach a component inside it by adding that component's script id, as in `self.card.title`.

A copy has the [shared Lua properties](/components/) and these:

| Name | What it is |
| --- | --- |
| `width`, `height` | The size of the slot. |
| A component's script id | That component inside the copy. |
| A name from the composite's script | A variable or function that the script defines, such as `self.card.reset()`. |
| `new` | Adds a component inside this copy. See [new](/scripting/new). |
| `collisionAt(x, y, tags)` | The colliders in this copy that contain a point and have one of the tags. The point is in the composite's pixels. Call it with a colon. |
| `getMousePosition()` | The pointer in the composite's pixels, as a table with `x` and `y`. Call it with a colon. |

Inside a frame, reading the copy's `x` and `y` gives the position the frame chose. A copy inside a [grid frame](/components/grid-frame) can move to another cell with `self:setPosition(row, column)`.

## Events

These functions go in the composite's script and run for each copy:

| Event | Runs when |
| --- | --- |
| `onLoad()` | The menu opens, or a script adds the copy. |
| `onShow()` | The copy is first shown during a visit. |
| `onUpdate(dt)` | Every frame while its menu or scene is on screen. `dt` is the time since the last frame, in seconds. |

Copies also receive the [pointer events](/components/).

## Example

This script lets each copy show its own caption. Put it in the composite's script, and give a [label](/components/label) inside the composite the script id `caption`. Each slot then has a **Title** field in the inspector.

```lua
---@property title string "Title"

function onLoad()
  self.caption.text = title
end
```

## Related

- [Composite](/assets/composite)
- [Composite copy](/scripting/composite)
- [Script properties](/scripting/properties)
