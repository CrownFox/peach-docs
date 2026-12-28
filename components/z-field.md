# Z field

A Z field is a group of components whose drawing order is set by a number on each one, called **Z**. Use it when the order changes during play, such as a character who walks in front of a tree and later behind it.

A Z field has no position or size. The components inside it are placed on the canvas as usual.

## Add it to a canvas

Right-click the canvas and choose **Add** > **Layout** > **Z field**. The field appears in the [Layers panel](/editor/layers). A Z field cannot go inside a frame or another Z field.

## Put components in it

- In the Layers panel, drag a component's row onto the middle of the Z field's row.
- Or select the field, click **Edit components**, and right-click the canvas to add new ones. Click **Done** or press Escape when you have finished.

While you edit a field, the Layers panel dims the rows outside it, and they cannot be selected or dragged. Clear **Show below** or **Show above** to hide the components drawn behind or in front of the field.

## Drawing order

Each component in the field has a **Z** field in the inspector, which starts at 0. A higher number draws in front.

In the Layers panel, the field's components are listed under its row, highest **Z** at the top, each with its number. Among components with the same number, the higher row is in front. Drop a row beside another in the field to give it that row's **Z**, or press **Ctrl+[** or **Ctrl+]** to trade places with the neighboring row, which swaps their **Z** values.

The field as a whole keeps one place in the list. Layers above it draw in front of everything inside, and layers below it draw behind.

## Inspector fields

A Z field has **Name**, **Script id**, a script field, and these:

| Field | What it does |
| --- | --- |
| **Color** | Tints every component inside. |
| **Visible** | Hides every component inside. [Colliders](/components/collider) inside still collide. |
| **Edit components** | Starts or finishes editing the contents of the field. |

## Lua

For the field itself:

| Name | What it is |
| --- | --- |
| `type`, `name` | `"zField"` and the field's name. Read only. |
| `visible` | `false` hides everything inside. |
| `color` | The tint for everything inside. |
| `enabled` | `false` stops clicks and collisions for everything inside. |
| `new` | Adds a component inside the field, with a `z` of 0. See [new](/scripting/new). |

`x`, `y`, `width`, and `height` read as `nil`, and setting them is an error.

For a component in the field, `z` reads and sets its drawing order. Reach that component by its own script id from the canvas, such as `self.hero` in the canvas script. You do not include the field's id.

## Events

A field's script receives `onLoad()`. A Z field does not receive pointer events.

## Example

This script draws whichever of two pictures is lower on the screen in front. Put it in the script of the menu, scene, or composite that holds the field, and give two images inside the field the script ids `hero` and `tree`.

```lua
function onUpdate(dt)
  self.hero.z = self.hero.y + self.hero.height
  self.tree.z = self.tree.y + self.tree.height
end
```

## Related

- [Shared fields](/components/)
- [Layers](/editor/layers)
- [Collider](/components/collider)
