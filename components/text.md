# Text

A text component is a box where the player types one line, such as a name or a password. For several lines, use a [text area](/components/text-area). To show words the player cannot change, use a [label](/components/label).

## Add it to a canvas

Right-click the canvas and choose **Add**, then **Input**, then **Text**.

## Inspector fields

| Field | What it does |
| --- | --- |
| **Value** | The text already in the box when the menu opens. Empty at first. |
| **Placeholder** | A hint shown while the box is empty, such as `Your name`. |
| **Font**, **Font size**, **Text color** | How the words look. See [Text and panel fields](/components/#text-and-panel-fields). A new text box has font size 20. |
| **Panel** | An optional [panel asset](/assets/panel) drawn behind the text. |

The component also has the [shared fields](/components/#shared-fields).

While the player is typing in the box, [registered keys](/scripting/register-key) do not fire.

## Lua properties

| Name | Type | What it does |
| --- | --- | --- |
| `value` | string | The text in the box. |
| `panel` | string | The path of the panel asset. |
| `enabled` | boolean | `false` stops the player from editing the text. |

The [shared Lua properties](/components/#shared-lua-properties) also apply.

## Events

`onChange()` runs each time the player changes the text, including after every typed letter. Setting `value` from a script does not run it. The component also has `onLoad` and the [pointer events](/components/#events).

## Example

This script goes on the text component. What the player types is lost when the menu is opened again, so the script copies it to `game.state` to use elsewhere in the game.

```lua
function onChange()
  game.state.name = self.value
end
```

## Related

- [Text area](/components/text-area)
- [Components](/components/)
- [Events](/scripting/events)
