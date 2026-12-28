# Button

A button is something the player clicks to make things happen, such as starting the game or opening another menu. Its artwork comes from a [button asset](/assets/button), and it can show text on top.

## Add it to a canvas

Right-click the canvas and choose **Add**, then **Input**, then **Button**. In the inspector, choose a button asset in the **Button** field. The component takes the size of that asset's default picture, and you can resize it afterwards.

![Inspector for a selected button, with the Button asset, Enabled, Text, Font, Font size, and Text color fields below the shared fields](/images/inspector-button.png)

## Inspector fields

| Field | What it does |
| --- | --- |
| **Button** | The [button asset](/assets/button) that supplies the default, pressed, and disabled pictures. |
| **Enabled** | On by default. While off, the button shows its disabled picture and ignores clicks. |
| **Text** | The words drawn in the middle of the button. Empty at first. |
| **Font**, **Font size**, **Text color** | How the words look. See [Text and panel fields](/components/#text-and-panel-fields). A new button has font size 24. |

The button also has the [shared fields](/components/#shared-fields). **Color** tints the button's picture and leaves the text as it is.

## Lua properties and methods

| Name | Type | What it does |
| --- | --- | --- |
| `text` | string | The words on the button. |
| `button` | string | The path of the button asset, such as `"ui/Continue"`. |
| `defaultImage`, `pressedImage`, `disabledImage` | string | The path of the [image asset](/assets/image) used for each state. Set one to replace that picture for this button. |
| `enabled` | boolean | `false` shows the disabled picture and ignores clicks. |
| `click()` | method | Runs `onInteract`, as if the player had clicked. It does nothing while the button is hidden or disabled. |

The [shared Lua properties](/components/#shared-lua-properties) also apply.

## Events

`onInteract()` runs when the player clicks the button. Buttons also have `onLoad` and the [pointer events](/components/#events).

## Example

This script goes on the button. Clicking the button opens the menu at `rooms/Town`.

```lua
function onInteract()
  game.openMenu("rooms/Town")
end
```

## Related

- [Button asset](/assets/button)
- [Components](/components/)
- [Events](/scripting/events)
