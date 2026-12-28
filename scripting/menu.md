# Menu canvas

In Lua, a [menu](/assets/menu) is an object with its own properties, methods, variables, and components. A menu's script reaches it as `self`, and other scripts reach the current menu as `game.currentMenu`.

## Properties

| Name | What it is |
| --- | --- |
| `type` | `"menu"`. Read only. |
| `name` | The name of the menu asset. Read only. |
| `width`, `height` | The size of the canvas in pixels. Read only. |
| `new` | Creates components on the menu. See [new](/scripting/new). |
| A script id | The component with that [script id](/scripting/names#script-ids). |
| Your variables and functions | Those the menu's script creates without `local`. |

## Methods

Call these with a colon.

| Method | Returns |
| --- | --- |
| `collisionAt(x, y, tags)` | A list of the enabled [colliders](/components/collider) that contain the point and have at least one of the tags. |
| `getMousePosition()` | A table with `x` and `y`, the pointer's position in menu pixels, or `nil` when the pointer is outside the game. |

`x` and `y` are menu pixels measured from the top left corner. `tags` is a list of strings, such as `{"solid", "hurt"}`. Each entry in the result has `collider`, `x`, and `y`, as described on [Collider](/components/collider#lua). The list is empty when nothing matches.

## Events

A menu's script can use `onLoad()`, `onUpdate(dt)`, and the four pointer events. [Events](/scripting/events) describes them.

## Example

This script prints the size of the menu, then reports each click on a collider tagged `door`. Put it in the menu's script.

```lua
function onLoad()
  print(self.name, self.width, self.height)
end

function onMouseDown()
  local point = self:getMousePosition()
  local hits = self:collisionAt(point.x, point.y, {"door"})
  if #hits > 0 then
    print("Clicked " .. hits[1].collider.name)
  end
end
```

## Related

- [Menu asset](/assets/menu)
- [game](/scripting/game)
- [Visits](/scripting/visits)
