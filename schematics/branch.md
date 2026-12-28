# Branch

A Branch node asks a true-or-false question and sends the flow one of two ways. Use it when something should happen only in some cases.

## Add it

Right-click the graph and choose **Flow**, then **Branch**.

## Pins

| Pin | Direction | Type | Meaning |
| --- | --- | --- | --- |
| Flow | In | Flow | Runs the node. |
| **condition** | In | Boolean | The question. Wire a red pin into it, or type `true` or `false`. Left empty, it counts as false. |
| **True** | Out | Flow | Followed when the condition is true. |
| **False** | Out | Flow | Followed when the condition is false. |

The two paths stay separate, because each node accepts only one incoming flow wire. To do something after the Branch in both cases, put a [Sequence](/schematics/sequence) in front: wire **Then 0** to the Branch and **Then 1** to the next step.

## Example

This graph greets a player differently after the first click. It is on a button.

1. **onInteract** leads to the Branch.
2. A [Get](/schematics/get) node reads `met` from **State** and feeds **condition**.
3. **True** sets the button's `text` to `Welcome back`.
4. **False** sets the `text` to `Nice to meet you`, then sets `met` in `game.state` to `true`.

It compiles to this Lua:

```lua
function onInteract()
  if game.state.met then
    self.text = "Welcome back"
  else
    self.text = "Nice to meet you"
    game.state.met = true
  end
end
```

`game.state` is a place to keep values for the whole play session. See [game](/scripting/game).

## Related

- [Compare](/schematics/compare)
- [Logic](/schematics/logic)
- [Sequence](/schematics/sequence)
