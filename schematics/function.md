# Function

A function is a set of steps with a name, so you can build them once and run them from several places. A Function node is where those steps start.

## Add it

Right-click the graph and choose **Functions**, then **Function**.

- To give the function an input of its own, called an argument, right-click the node and choose **Add Argument**.
- To remove one, right-click the argument's row and choose **Delete argument**.

## Pins

| Pin | Direction | Type | Meaning |
| --- | --- | --- | --- |
| **name** | In | Text | The function's name. Letters, digits, and `_`, not starting with a digit. Starts as `run`. |
| **Then** | Out | Flow | The first step of the function. |
| **name** (one for each argument) | In | Text | The argument's name. |
| **type** (one for each argument) | Field | Text | The argument's type, such as `number` or `string`. Starts as `any`. |
| Argument | Out | Follows its type | The value the caller passed in. |

The label beside an argument's output pin shows the argument's name. A new argument is named `arg0`, `arg1`, and so on. When you rename an argument, its output pin and the Lua use the new name.

To hand back an answer, end the flow with a [Return](/schematics/return) node.

## Run it

Add a [Call](/schematics/call) node from **Call**, then **Call**, leave **object** as `self`, and choose your function in its dropdown.

The **Call** menu also lists your function by name. That node is ready to use.

A function in a [global](/schematics/) schematic can be run from anywhere in the game.

## Example

`greet` prints the name it is given. **onLoad** runs it with `Ada`.

```lua
function onLoad()
  local r_1a2b3c4d = self.greet("Ada")
end

function greet(who)
  local r_5e6f7a8b = print(who)
end
```

When an argument has a type, a `---@types` comment is written above the function to record it.

## Related

- [Call](/schematics/call)
- [Return](/schematics/return)
- [Schematics](/schematics/)
