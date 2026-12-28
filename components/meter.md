# Meter

A meter is a bar that fills according to a number, such as health, energy, or loading progress. The player watches it and your scripts change it. For a bar the player can drag, use a [slider](/components/slider).

## Add it to a canvas

Right-click the canvas and choose **Add**, then **Graphics**, then **Meter**.

## Inspector fields

| Field | What it does |
| --- | --- |
| **Min** | The number at which the bar is empty. 0 by default. |
| **Max** | The number at which the bar is full. 100 by default. |
| **Value** | The current number. 40 by default. |
| **Fill** | The color of the filled part of the bar. |
| **Panel** | An optional [panel asset](/assets/panel) drawn around the bar. |

The meter also has the [shared fields](/components/#shared-fields).

## Lua properties

| Name | Type | What it does |
| --- | --- | --- |
| `value` | number | The current number. It is kept between `min` and `max`. |
| `min`, `max` | number | The numbers for an empty and a full bar. |
| `panel` | string | The path of the panel asset. |

The [shared Lua properties](/components/#shared-lua-properties) also apply.

## Events

A meter has `onLoad` and the [pointer events](/components/#events).

## Example

This script goes on the meter. When the menu opens, it shows the player's health from `game.state`, starting it at 100 the first time.

```lua
function onLoad()
  game.state.health = game.state.health or 100
  self.value = game.state.health
end
```

## Related

- [Slider](/components/slider)
- [Components](/components/)
