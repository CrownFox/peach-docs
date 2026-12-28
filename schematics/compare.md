# Compare

A compare node checks two values and answers true or false. There are four: **Equal**, **Not equal**, **Less**, and **Greater**. Feed the answer into a [Branch](/schematics/branch).

## Add it

Right-click the graph and choose **Data**, then the comparison.

## Pins

| Pin | Direction | Type | Meaning |
| --- | --- | --- | --- |
| **a** | In | Any | The first value. Starts as `0`. |
| **b** | In | Any | The second value. Starts as `0`. |
| **value** | Out | Boolean | The answer. |

| Node | True when | Lua |
| --- | --- | --- |
| **Equal** | `a` and `b` are the same | `==` |
| **Not equal** | `a` and `b` differ | `~=` |
| **Less** | `a` is smaller than `b` | `<` |
| **Greater** | `a` is larger than `b` | `>` |

For "greater than or equal", pass the answer of **Less** through a [Not](/schematics/logic) node.

## Compare with a number

Type the number into **a** or **b**. When the other pin is wired to text, what you type is kept as text, so the two can match. A number and the same digits as text count as different, and **Less** and **Greater** stop with an error when given one of each.

## Example

When a button is clicked, this graph prints a message if the button sits to the right of position 100. **onInteract** leads to a Branch. **Greater** compares the button's `x`, read with a [Get](/schematics/get) node, with `100` typed in **b**, and feeds the Branch's **condition**.

```lua
function onInteract()
  if (self.x > 100) then
    local r_1a2b3c4d = print("Right side")
  else
  end
end
```

## Related

- [Branch](/schematics/branch)
- [Logic](/schematics/logic)
