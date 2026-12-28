# Lua

A Lua node holds lines of Lua that you type yourself. Use it for something the other nodes cannot do. It is meant for people who know a little Lua; see [Scripts](/scripting/scripts).

## Add it

Right-click the graph and choose **Functions**, then **Lua**.

## Pins

| Pin | Direction | Type | Meaning |
| --- | --- | --- | --- |
| Flow | In | Flow | Runs the lines. |
| **Then** | Out | Flow | What happens after them. |

The node has a text box for the code and no data pins. Click outside the box to save what you typed.

## Lua it compiles to

Your lines are copied into the schematic at the point where the flow reaches the node. A mistake in them stops the whole schematic from loading, and the console shows the error.

## Example

This menu graph makes the space bar print a word. A Lua node after **onLoad** holds these three lines:

```lua
game.registerKey(BTN_SPACE, "down", function()
  print("Jump")
end)
```

The schematic becomes:

```lua
function onLoad()
  game.registerKey(BTN_SPACE, "down", function()
    print("Jump")
  end)
end
```

## Related

- [Scripts](/scripting/scripts)
- [game.registerKey](/scripting/register-key)
- [Schematics](/schematics/)
