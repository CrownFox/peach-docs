# Label

A label shows a short piece of text that the player reads, such as a title, a score, or a character's name. For long passages that need to scroll, use a [text block](/components/text-block).

## Add it to a canvas

Right-click the canvas and choose **Add**, then **Graphics**, then **Label**.

## Inspector fields

| Field | What it does |
| --- | --- |
| **Text** | The words to show. A new label says `Label`. Long text wraps onto more lines, and anything that does not fit is cut off. |
| **Align** | Nine squares that choose where the text sits: left, middle, or right, and top, center, or bottom. The default is the center of the label. |
| **Font**, **Font size**, **Text color** | How the words look. See [Text and panel fields](/components/#text-and-panel-fields). A new label has font size 20. |
| **Panel** | An optional [panel asset](/assets/panel) drawn behind the text. |

The label also has the [shared fields](/components/#shared-fields). **Color** tints the whole label, text included.

## Lua properties

| Name | Type | What it does |
| --- | --- | --- |
| `text` | string | The words. Use `\n` to start a new line. |
| `panel` | string | The path of the panel asset. |

The [shared Lua properties](/components/#shared-lua-properties) also apply.

## Events

A label has `onLoad` and the [pointer events](/components/#events). A click on it passes through to a button, image, or sprite behind it.

## Example

This script goes on the label. When the menu opens, it shows how many coins the player has, using a value kept in `game.state`.

```lua
function onLoad()
  local coins = game.state.coins or 0
  self.text = "Coins: " .. coins
end
```

## Related

- [Text block](/components/text-block)
- [Panel](/components/panel)
- [Components](/components/)
