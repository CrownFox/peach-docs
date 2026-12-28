# Variable

A variable is a named box that holds a value while the game runs, such as a score. A Variable node creates one and gives it its starting value.

## Add it

Right-click the graph and choose **Variables**, then **Variable**.

## Pins

| Pin | Direction | Type | Meaning |
| --- | --- | --- | --- |
| **name** | In | Text | The variable's name. Use letters, digits, and `_`, starting with a letter or `_`. Starts as `value`; give each variable its own name. |
| **scope** | In | Text | A dropdown: `local` or `public`. |
| **type** | In | Text | `number` (the start), `integer`, `float`, `string`, `text`, `boolean`, or `table`. Another word makes the pins accept any type. |
| **value** | In | Follows **type** | The starting value. |
| **value** | Out | Follows **type** | The value the variable holds now. |

Set **type** before you type or wire the starting value. A [Table](/schematics/table) node can be wired in only when **type** is `table`.

| Scope | Who can use it |
| --- | --- |
| `local` | Only this schematic. |
| `public` | This schematic, and other scripts that can reach its owner. It is stored on `self`, the thing the schematic belongs to. |

The starting value is set once, when the schematic loads. The node needs no flow wire. Type the starting value or wire it from a [data node](/schematics/literal); a [Call](/schematics/call) result is empty at that moment.

## Change it later

After the node exists, the right-click menus **Get** and **Set** list the variable by name. When the list already has that name, a local variable appears as `local` followed by the name. On a generic [Get](/schematics/get) or [Set](/schematics/set) node, type `local` in **object** to reach a local variable, or `self` for a public one.

## Example

This graph counts the clicks on a button. A Variable named `clicks` starts at `0`. **onInteract** leads to a **Set clicks** node whose value is `clicks` plus 1, then to a **print** node.

```lua
local clicks = 0

function onInteract()
  clicks = (clicks + 1)
  local r_1a2b3c4d = print(clicks)
end
```

A public variable named `lives` that starts at `3` compiles to `self.lives = 3`.

## Related

- [Property](/schematics/property)
- [Get](/schematics/get)
- [Set](/schematics/set)
