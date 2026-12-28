# Logic

A logic node combines true-or-false values. There are three: **And**, **Or**, and **Not**. Use one when a [Branch](/schematics/branch) depends on more than one question.

## Add it

Right-click the graph and choose **Data**, then **And**, **Or**, or **Not**.

## Pins

| Pin | Direction | Type | Meaning |
| --- | --- | --- | --- |
| **a** | In | Boolean | The first value. Starts as `false`. |
| **b** | In | Boolean | The second value. Starts as `false`. **Not** has no **b** pin. |
| **value** | Out | Boolean | The answer. |

| Node | The answer is true when | Lua |
| --- | --- | --- |
| **And** | Both values are true. | `(a and b)` |
| **Or** | At least one value is true. | `(a or b)` |
| **Not** | `a` is false. | `(not a)` |

A logic node has no flow pins. It works out its answer when another node needs it.

## Example

This button graph opens a door when the player has a key and the door is still shut. Two [Get](/schematics/get) nodes read `hasKey` and `doorOpen` from **State**. **Not** turns `doorOpen` around, **And** joins the two, and the answer feeds a Branch after **onInteract**. **True** sets `doorOpen` to `true`.

```lua
function onInteract()
  if (game.state.hasKey and (not game.state.doorOpen)) then
    game.state.doorOpen = true
  else
  end
end
```

## Related

- [Compare](/schematics/compare)
- [Branch](/schematics/branch)
