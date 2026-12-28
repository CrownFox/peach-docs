# Panel

A panel is a box with a decorative border, drawn from a [panel asset](/assets/panel). Use it as a background for a group of other components, such as a dialog window or an inventory. It can be any size, and the asset decides how its border and middle fill that size.

## Add it to a canvas

Right-click the canvas and choose **Add**, then **Graphics**, then **Panel**. In the inspector, choose a panel asset in the **Panel** field. The component takes the size of the asset's picture, and you then resize it as needed.

To draw things on top of the panel, keep their rows above the panel's row in the [Layers panel](/editor/layers#change-the-drawing-order).

## Inspector fields

| Field | What it does |
| --- | --- |
| **Panel** | The [panel asset](/assets/panel) to draw. **Clear** removes it. |

The panel also has the [shared fields](/components/#shared-fields).

## Lua properties

| Name | Type | What it does |
| --- | --- | --- |
| `panel` | string | The path of the panel asset, such as `"ui/Frame"`. Setting it to `nil` returns to the inspector choice. |

The [shared Lua properties](/components/#shared-lua-properties) also apply.

## Events

A panel has `onLoad` and the [pointer events](/components/#events). It has no click event, and a click on it passes through to a button, image, or sprite behind it.

## Example

This script goes on the menu. It hides the panel whose script id is `dialog` when the menu opens.

```lua
function onLoad()
  self.dialog.visible = false
end
```

This changes the panel alone. Show or hide the components drawn on top of it separately.

## Related

- [Panel asset](/assets/panel)
- [Label](/components/label)
- [Components](/components/)
