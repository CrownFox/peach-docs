# Keys

Scripts name keyboard keys with constants that start with `BTN_`, such as `BTN_A` or `BTN_SPACE`. Use these names with `game.keyDown` to check whether a key is held, and with [`game.registerKey`](/scripting/register-key) to run a function when a key is pressed or released.

## Key names

| Keys | Names |
| --- | --- |
| Letters | `BTN_A` to `BTN_Z` |
| Number row | `BTN_0` to `BTN_9` |
| Number pad | `BTN_NUMPAD0` to `BTN_NUMPAD9`, `BTN_NUMPAD_ENTER` |
| Function keys | `BTN_F1` to `BTN_F12` |
| Arrows | `BTN_LEFT`, `BTN_RIGHT`, `BTN_UP`, `BTN_DOWN` |
| Modifiers | `BTN_LSHIFT`, `BTN_RSHIFT`, `BTN_LCTRL`, `BTN_RCTRL`, `BTN_LALT`, `BTN_RALT`, `BTN_LMETA`, `BTN_RMETA` |
| Editing and movement | `BTN_SPACE`, `BTN_ENTER`, `BTN_ESCAPE`, `BTN_TAB`, `BTN_BACKSPACE`, `BTN_DELETE`, `BTN_INSERT`, `BTN_HOME`, `BTN_END`, `BTN_PAGEUP`, `BTN_PAGEDOWN`, `BTN_CAPSLOCK` |
| Punctuation | `BTN_MINUS`, `BTN_EQUAL`, `BTN_LEFTBRACKET`, `BTN_RIGHTBRACKET`, `BTN_BACKSLASH`, `BTN_SEMICOLON`, `BTN_QUOTE`, `BTN_COMMA`, `BTN_PERIOD`, `BTN_SLASH`, `BTN_BACKQUOTE` |

The `LMETA` and `RMETA` keys are the Windows keys, or the Command keys on a Mac.

A name stands for a physical key, using its position on a US keyboard. Holding Shift does not change it, and on other keyboard layouts the letter printed on the key can differ.

Each constant is a string holding the browser's code for the key, such as `"KeyA"` or `"Space"`.

In a schematic, a [Key node](/schematics/key) captures a key press and provides its name.

## Check whether a key is held

`game.keyDown(key)` returns `true` while the key is held and `false` otherwise. It also returns `false` while the player is typing in a text field.

This script moves a component with the arrow keys. Put it in the menu's script, and give a component on the menu the script id `hero`.

```lua
function onUpdate(dt)
  if game.keyDown(BTN_RIGHT) then
    self.hero.x = self.hero.x + 200 * dt
  end
  if game.keyDown(BTN_LEFT) then
    self.hero.x = self.hero.x - 200 * dt
  end
end
```

## Related

- [game.registerKey](/scripting/register-key)
- [Events](/scripting/events)
