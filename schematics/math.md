# Math

A math node does arithmetic with two numbers. There are four: **Add**, **Subtract**, **Multiply**, and **Divide**.

## Add it

Right-click the graph and choose **Data**, then the operation.

## Pins

| Pin | Direction | Type | Meaning |
| --- | --- | --- | --- |
| **a** | In | Number | The first number. Starts as `0`. |
| **b** | In | Number | The second number. Starts as `0`. |
| **value** | Out | Number | `a + b`, `a - b`, `a * b`, or `a / b`. |

A math node has no flow pins. It works out its answer when another node needs it. In Lua, `*` means multiply and `/` means divide.

## Example

This composite graph moves the composite 100 pixels to the right each second. **onUpdate** runs a **Set x** node. A **Multiply** node multiplies **dt** by `100`, and an **Add** node adds that to the current `x`.

```lua
function onUpdate(dt)
  self.x = (self.x + (dt * 100))
end
```

Each math node adds its own pair of parentheses, so the order of your wires decides the order of the arithmetic.

## Related

- [Compare](/schematics/compare)
- [Get](/schematics/get)
- [Literal](/schematics/literal)
