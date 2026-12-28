# Key

A Key node stands for one key on the keyboard, such as the space bar. Feed it to nodes that check or listen for key presses.

## Add it

Right-click the graph and choose **Data**, then **Key**.

To choose the key, click the button on the node. It reads **Press a key**; press the key you want. The node starts with `BTN_A`.

`Escape` cancels the choice. To use the `Escape` key in your game, write `BTN_ESCAPE` in a [Lua](/schematics/lua) node.

## Pins

| Pin | Direction | Type | Meaning |
| --- | --- | --- | --- |
| Named after the key, such as **BTN_SPACE** | Out | Text | The chosen key. |

[Keys](/scripting/keys) lists every key name.

## Example

This menu graph notices while the space bar is held. **onUpdate** runs a [Call](/schematics/call) node with **Game** and `keyDown`, with the Key node wired into **key**. A [Branch](/schematics/branch) then tests the result. Here **True** leads to a **print** node with `Holding`.

```lua
function onUpdate(dt)
  local r_1a2b3c4d = game.keyDown(BTN_SPACE)
  if r_1a2b3c4d then
    local r_5e6f7a8b = print("Holding")
  else
  end
end
```

## Related

- [Keys](/scripting/keys)
- [game.registerKey](/scripting/register-key)
- [Lua](/schematics/lua)
