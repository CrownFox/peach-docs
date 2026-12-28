# Literal

A literal is a fixed value that you write into the graph. There are four literal nodes: **Text**, **Number**, **True**, and **False**. Use one to feed the same value into one or more pins.

## Add it

Right-click the graph and choose **Data**, then **Text**, **Number**, **True**, or **False**.

## Pins

| Node | Pin | Direction | Type | Starts as |
| --- | --- | --- | --- | --- |
| **Text** | **value** | Out | Text | Empty text |
| **Number** | **value** | Out | Number | `0` |
| **True** | **value** | Out | Boolean | `true` |
| **False** | **value** | Out | Boolean | `false` |

The field beside the pin holds the value. A **Text** node saves exactly what you type, and a **Number** node saves a number. Anything in a **Number** field that is not a number becomes `0`.

## Lua it compiles to

A literal is written straight into the line that uses it. A **Text** node holding `Hello`, wired into **print** on **onLoad**, makes this:

```lua
function onLoad()
  local r_1a2b3c4d = print("Hello")
end
```

## Related

- [Math](/schematics/math)
- [Table](/schematics/table)
- [Schematics](/schematics/)
