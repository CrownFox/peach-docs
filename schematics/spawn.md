# New Component

A New Component node adds a component while the game is running, such as a new enemy or a label. The addition lasts for the [visit](/scripting/visits), and your saved menu stays as it is.

## Add it

Right-click the graph and choose **Objects**, then **New Component**. Pick what to add in the dropdown on the node.

## Pins

| Pin | Direction | Type | Meaning |
| --- | --- | --- | --- |
| Flow | In | Flow | Adds the component. |
| **Then** | Out | Flow | What happens next. |
| **object** | In | Table | What to add it to: a menu, scene, composite, frame, Z field, or scene viewer. Starts as `self`. |
| First setting | In | Text | What to build. See the table below. |
| **scriptId** | In | Text | An optional [script id](/scripting/names) for the new component. It must be unused among the components of the canvas or frame that receives the new component. |
| **result** | Out | Table | The new component. |

In the schematic of a button or other simple component, change **object**, for example by wiring in **Parent** from an [Object](/schematics/object) node.

| Dropdown choice | First setting |
| --- | --- |
| `composite`, `image`, `button`, `panel`, `sprite` | The asset path, such as `Composites/Player`. |
| `scene` | The scene path. This adds a scene viewer. |
| `label`, `text` | The words to show. `text` adds a text field. |
| `collider` | `square` or `circle`. |

The label beside the first setting changes with the dropdown: **path** for an asset or scene, **text** for `label` and `text`, and **shape** for `collider`.

A new component starts at position 0, 0, in front of the others. Move it with [Set](/schematics/set) nodes after it.

## Example

This menu graph adds a composite where the player presses. **onMouseDown** leads to **getMousePosition**, then New Component with `Composites/Player`, then two Set nodes. Wire **result** into the **object** of each Set node, and use [Get](/schematics/get) nodes to read `x` and `y` from the mouse position.

```lua
function onMouseDown()
  local r_1a2b3c4d = self:getMousePosition()
  local r_5e6f7a8b = self.new.composite("Composites/Player")
  r_5e6f7a8b.x = r_1a2b3c4d.x
  r_5e6f7a8b.y = r_1a2b3c4d.y
end
```

When you fill in **scriptId** with `player`, the middle line becomes `self.new.composite("Composites/Player", "player")`.

## Related

- [new](/scripting/new)
- [Object](/schematics/object)
