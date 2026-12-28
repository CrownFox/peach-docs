# Return

A Return node stops a flow and can hand back an answer. Use it in a [Function](/schematics/function) that works something out, in a page condition, or in a page insert.

## Add it

Right-click the graph and choose **Flow**, then **Return**.

## Pins

| Pin | Direction | Type | Meaning |
| --- | --- | --- | --- |
| Flow | In | Flow | Runs the node. |
| **type** | In | Text | The type of the answer, such as `number`, `string`, `boolean`, `table`, or a name of your own. Starts as `any`. [Call](/schematics/call) nodes use it to color their result pin. |
| **value** | In | Follows **type** | The answer. |

A Return node has no flow output. It has to be the last step on its path.

## Where the answer goes

The **value** is handed back in a Function, in **visible()**, and in **value()**. In any other event, such as **onLoad**, Return only stops the event early.

## Example: a function that doubles a number

A Function named `double` has one argument, `amount`, with type `number`. A [Multiply](/schematics/math) node multiplies `amount` by `2` and feeds a Return node whose type is `number`.

```lua
---@types number
function double(amount)
  return (amount * 2) ---@types number
end
```

The `---@types` comments record the types so other nodes can use them.

## Example: a page condition

This condition shows its block once `met` in `game.state` is true. **visible** leads to a Branch, **condition** comes from a [Get](/schematics/get) node, and **True** leads to a Return with `true` as its value.

```lua
function visible()
  if game.state.met then
    return true
  else
  end
  return false
end
```

A page insert that always says the same thing can wire **value** straight into a Return.

```lua
function value()
  return "Ada"
end
```

## Related

- [Function](/schematics/function)
- [Call](/schematics/call)
- [Event](/schematics/event)
