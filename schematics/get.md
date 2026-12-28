# Get

A Get node reads a value by name, such as a component's `x` position or a score kept in `game.state`.

## Add it

- For a name the editor already knows, right-click the graph and choose **Get**, then the name. The node arrives filled in.
- For an empty node, choose **Variables**, then **Get**.

A ready-made Get node reads from `self`. In the schematic of a book page, the ready-made Get nodes for the [page viewer](/components/page-viewer) read from `parent`, which is the viewer showing the page.

## Pins

| Pin | Direction | Type | Meaning |
| --- | --- | --- | --- |
| **object** | In | Table | Where to look. Wire in an [Object](/schematics/object) or another blue value, or type `self`, `game.state`, or `local`. Starts as `self`. |
| **name** | In | Text | Which value to read. |
| **value** | Out | Depends on the name | The value found. |

A Get node has no flow pins. It reads the value at the moment another node needs it.

## Choose the name

The node has a dropdown of names known for the chosen object. It includes names that a [Set](/schematics/set) node in this graph writes to the same object. Choose **Use input** to type a name yourself. When a wire is plugged into **name**, the wire supplies the name.

The dropdown also includes values that can only be read. For a [tile](/components/tile), these are `tileset`, `tileX`, and `tileY`.

With `local` in **object**, the dropdown lists this schematic's local [variables](/schematics/variable).

The result of some nodes is itself a group of values. For example, **getMousePosition** gives a point with `x` and `y`. Wire it into **object** and the dropdown offers those names.

## Example

This menu graph prints where the player presses. **onMouseDown** leads to **getMousePosition** from the **Call** menu, then to **print**. A Get node reads `x` from the result.

```lua
function onMouseDown()
  local r_1a2b3c4d = self:getMousePosition()
  local r_5e6f7a8b = print(r_1a2b3c4d.x)
end
```

The Get node appears in the Lua as `.x`, written where its value is used.

## Related

- [Set](/schematics/set)
- [Object](/schematics/object)
- [As table](/schematics/as-table)
