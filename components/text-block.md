# Text Block

A text block shows a longer passage of text, such as instructions, a letter, or a message log. It keeps your line breaks, starts at the top left, and can scroll. The player reads it and cannot type in it.

## Add it to a canvas

Right-click the canvas and choose **Add**, then **Graphics**, then **Text Block**. Type the passage in the **Text** field.

## Inspector fields

| Field | What it does |
| --- | --- |
| **Text** | The passage. It can have several lines. Empty at first. |
| **Scrollable** | On by default. The player can scroll to read text that does not fit. When off, the extra text is cut off. |
| **Scroll to** | Which end of the passage shows when the menu opens: **Start** (the default) or **End**. |
| **Font**, **Font size**, **Text color** | How the words look. See [Text and panel fields](/components/#text-and-panel-fields). A new text block has font size 18. |
| **Panel** | An optional [panel asset](/assets/panel) drawn behind the text. |

The text block also has the [shared fields](/components/#shared-fields).

A scrollable text block that has text in it takes mouse clicks, so keep it clear of buttons behind it.

## Lua properties

| Name | Type | What it does |
| --- | --- | --- |
| `text` | string | The passage. Use `\n` to start a new line. |
| `scrollable` | boolean | Whether the player can scroll. |
| `scrollTo` | string | `"start"` or `"end"`. |
| `panel` | string | The path of the panel asset. |

The [shared Lua properties](/components/#shared-lua-properties) also apply.

## Events

A text block has `onLoad` and the [pointer events](/components/#events).

## Example

This script goes on the text block. It fills the block with two lines when the menu opens.

```lua
function onLoad()
  self.text = "You wake up in a small room.\nThe door is locked."
end
```

## Related

- [Label](/components/label)
- [Page viewer](/components/page-viewer)
- [Components](/components/)
