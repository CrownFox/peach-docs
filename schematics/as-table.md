# As table

An As table node lets you treat a value as a table, a group of named values, so you can read the names inside it. Use it when an output has a color that will not connect to an **object** pin, such as a gray custom type.

## Add it

Right-click the graph and choose **Data**, then **As table**.

## Pins

| Pin | Direction | Type | Meaning |
| --- | --- | --- | --- |
| **value** | In | Any | The value to treat as a table. |
| **table** | Out | Table | The same value, with a blue pin. |

The node changes only the pin's type. The value stays exactly as it was, so the value has to hold named values already.

## Lua it compiles to

The node adds nothing to the Lua. Whatever is wired into **value** is used as is.

## Example

Suppose a [global script](/scripting/scripts) has a function, `battleLib:loadBattler`, that names its answer with the type `battler`:

```lua
battleLib = {}

function battleLib:loadBattler(id) ---@types string
  local battler = { hp = 10 }
  return battler ---@types battler
end
```

In a schematic, add a general [Call](/schematics/call) node, type `battleLib` in **object**, choose `loadBattler`, and type `slime` in **id**. The node has a gray result pin. Wire it into As table, wire **table** into the **object** of a [Get](/schematics/get) node named `hp`, and print the value on **onLoad**.

```lua
function onLoad()
  local r_1a2b3c4d = battleLib:loadBattler("slime")
  local r_5e6f7a8b = print(r_1a2b3c4d.hp)
end
```

## Related

- [Get](/schematics/get)
- [Call](/schematics/call)
- [Properties](/scripting/properties)
