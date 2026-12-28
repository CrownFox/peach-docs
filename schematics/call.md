# Call

A Call node runs a function: a ready-made action such as opening a menu, or a [function](/schematics/function) you built.

## Add it

Right-click the graph and open **Call**.

| Menu choice | What you get |
| --- | --- |
| **Call** | A node with an **object** pin and a dropdown of that object's functions. |
| **print** | A node that writes a value to the console on the **Game** tab. Text and numbers are written out; other values show as `?`. |
| A function name | A node ready to run that function on `self`, with no **object** pin. |

To use the general node, set **object** first: type it, such as `game`, or wire in an [Object](/schematics/object). Then choose the function in the dropdown. For a menu, scene, composite, or component, the dropdown lists the functions Peach provides for that object together with the functions you wrote for it. For example, a menu that defines its own `greet` function lists both `greet` and `collisionAt`.

## Pins

| Pin | Direction | Type | Meaning |
| --- | --- | --- | --- |
| Flow | In | Flow | Runs the function. |
| **Then** | Out | Flow | What happens next. |
| **object** | In | Table | What the function belongs to. The general node only. |
| One for each argument | In | Depends on the function | The information the function needs, labeled with its name, such as **path**. |
| **result** | Out | Depends on the function | What the function hands back. A function with several answers has one pin for each. |

What you type into an argument pin is saved according to its color, as described in [Type a value on a node](/schematics/#type-a-value-on-a-node).

The result is ready for nodes later on the same flow path.

## Lua it compiles to

A general Call node with **Game** and `openMenu`, given the path `Shop`, run from a button's **onInteract**:

```lua
function onInteract()
  local r_1a2b3c4d = game.openMenu("Shop")
end
```

The Lua keeps every result under a generated name, even when nothing uses it.

A ready-made node for a built-in function of a menu or scene is written with a colon, as in `self:getMousePosition()`. A node for one of your own functions is written with a dot, as in `self.greet("Ada")`.

A function that a global script declares on its own, outside any table, is listed in the dropdown when you type `global` in **object**.

## Related

- [Function](/schematics/function)
- [Object](/schematics/object)
- [game](/scripting/game)
