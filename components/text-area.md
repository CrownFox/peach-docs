# Text area

A text area is a box where the player types several lines, such as a journal entry or a message. Pressing Enter starts a new line. For a single line, use a [text](/components/text) component.

## Add it to a canvas

Right-click the canvas and choose **Add**, then **Input**, then **Text area**.

## Inspector fields

| Field | What it does |
| --- | --- |
| **Value** | The text already in the box when the menu opens. It can have several lines. Empty at first. |
| **Placeholder** | A hint shown while the box is empty. |
| **Font**, **Font size**, **Text color** | How the words look. See [Text and panel fields](/components/#text-and-panel-fields). A new text area has font size 20. |
| **Panel** | An optional [panel asset](/assets/panel) drawn behind the text. |

The component also has the [shared fields](/components/#shared-fields).

While the player is typing in the box, [registered keys](/scripting/register-key) do not fire.

## Lua properties

| Name | Type | What it does |
| --- | --- | --- |
| `value` | string | The text in the box. Line breaks appear as `\n`. |
| `panel` | string | The path of the panel asset. |
| `enabled` | boolean | `false` stops the player from editing the text. |

The [shared Lua properties](/components/#shared-lua-properties) also apply.

## Events

`onChange()` runs each time the player changes the text. Setting `value` from a script does not run it. The component also has `onLoad` and the [pointer events](/components/#events).

## Example

This script goes on the text area. It remembers what the player wrote and puts it back the next time the menu opens.

```lua
function onLoad()
  self.value = game.state.journal or ""
end

function onChange()
  game.state.journal = self.value
end
```

## Related

- [Text](/components/text)
- [Text block](/components/text-block)
- [Components](/components/)
