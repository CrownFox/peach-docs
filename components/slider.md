# Slider

A slider is a bar that the player drags to choose a number between a minimum and a maximum. Use it for settings such as volume or brightness.

## Add it to a canvas

Right-click the canvas and choose **Add** > **Input** > **Slider**.

## Inspector fields

A slider has the [shared fields](/components/) and these:

| Field | What it does |
| --- | --- |
| **Panel** | An optional [panel](/assets/panel) drawn behind the slider. |
| **Min** | The lowest number. It starts at 0. |
| **Max** | The highest number. It starts at 100. |
| **Value** | The number the slider starts at. It starts at 0. |
| **Step** | The distance between the numbers the player can choose, counted from the minimum. It starts at 1. A step of 0 or less counts as 1. |
| **Fill** | The color of the filled part of the bar. |

The slider always keeps its value between **Min** and **Max** and on a step. A number outside those limits moves to the nearest one that fits.

The canvas shows the current number on the slider. The **Game** tab shows the bar without the number, so add a [label](/components/label) if the player needs to read it.

## Lua

A slider has the [shared Lua properties](/components/) and these:

| Name | What it is |
| --- | --- |
| `value` | The current number. |
| `min` | The lowest number. |
| `max` | The highest number. |
| `panel` | The path of the panel. |

You can set all four. Setting one of them to `nil` brings back the inspector value. **Step** can only be changed in the inspector.

## Events

`onChange()` runs each time the player moves the slider to a new number, including while dragging. A change made by a script does not run it.

## Example

This script shows the slider's number in a label. Put it in the slider's script, and give a label on the same canvas the script id `percent`.

```lua
local function showValue()
  parent.percent.text = math.floor(self.value) .. "%"
end

function onLoad()
  showValue()
end

function onChange()
  showValue()
end
```

## Related

- [Meter](/components/meter)
