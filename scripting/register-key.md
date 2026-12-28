# game.registerKey

`game.registerKey` runs a function when the player presses or releases a key. Use it for actions that happen once per press, such as opening an inventory. For movement while a key is held, use [`game.keyDown`](/scripting/keys#check-whether-a-key-is-held).

## Signature

```lua
game.registerKey(key, event, fn)
```

| Argument | What to pass |
| --- | --- |
| `key` | A [key name](/scripting/keys), such as `BTN_E`. |
| `event` | `"down"` for a press or `"up"` for a release. |
| `fn` | A function with no arguments, or `nil` to remove the function for this key and event. |

It returns nothing.

## How registration works

A registered key belongs to the menu on top when you call `game.registerKey`, which is a [modal](/scripting/game#modals) if one is open. Register keys in that menu's `onLoad`.

- Each key and event holds one function per menu. Registering again replaces it.
- The keys work while their menu is on top. While a modal is open, only the modal's keys run.
- Opening the menu again with `game.openMenu` starts with no keys. **Back** and **Forward** keep them.
- Holding a key runs the `"down"` function once.
- Keys do not run while the player is typing in a text field.

## Errors

`game.registerKey` raises an error when no menu is open, when `key` is missing, when `event` is not `"down"` or `"up"`, and when `fn` is not a function or `nil`. Pass `nil` explicitly to remove a key. An error inside `fn` appears in the [console](/scripting/console).

## Example

This script shows a panel while the player holds Tab, and stops listening for Escape once it has been used. Put it in the menu's script, and give a component on the menu the script id `stats`.

```lua
function onLoad()
  self.stats.visible = false

  game.registerKey(BTN_TAB, "down", function()
    self.stats.visible = true
  end)

  game.registerKey(BTN_TAB, "up", function()
    self.stats.visible = false
  end)

  game.registerKey(BTN_ESCAPE, "down", function()
    print("Escape pressed")
    game.registerKey(BTN_ESCAPE, "down", nil)
  end)
end
```

## Related

- [Keys](/scripting/keys)
- [Key node](/schematics/key)
