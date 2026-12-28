# Toggle

A toggle is a checkbox with a label: it is either on or off, and the player clicks it to switch. Use it for settings such as sound on or off. To offer a list of options together, use a [toggle group](/components/toggle-group).

## Add it to a canvas

Right-click the canvas and choose **Add**, then **Input**, then **Toggle**.

## Inspector fields

| Field | What it does |
| --- | --- |
| **Text** | The words beside the checkbox. A new toggle says `Option`. |
| **On** | Whether the toggle starts switched on. Off by default. |
| **Font**, **Font size**, **Text color** | How the words look. See [Text and panel fields](/components/#text-and-panel-fields). A new toggle has font size 20. |
| **Panel** | An optional [panel asset](/assets/panel) drawn behind the toggle. |

The toggle also has the [shared fields](/components/#shared-fields).

The toggle shows ☑ when it is on and ☐ when it is off.

## Lua properties

| Name | Type | What it does |
| --- | --- | --- |
| `value` | boolean | `true` when the toggle is on. |
| `text` | string | The words beside the checkbox. |
| `panel` | string | The path of the panel asset. |
| `enabled` | boolean | `false` stops the player from switching it. |

The [shared Lua properties](/components/#shared-lua-properties) also apply.

## Events

`onChange()` runs when the player switches the toggle. Setting `value` from a script does not run it. The toggle also has `onLoad` and the [pointer events](/components/#events).

## Example

This script goes on a toggle labelled `Sound`. It switches all game audio on and off with [`game.volume`](/scripting/game), and shows the current setting when the menu opens.

```lua
function onLoad()
  self.value = game.volume > 0
end

function onChange()
  if self.value then
    game.volume = 1
  else
    game.volume = 0
  end
end
```

## Related

- [Toggle group](/components/toggle-group)
- [Components](/components/)
- [Events](/scripting/events)
