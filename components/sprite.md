# Sprite

A sprite component shows an animated picture, such as a walking character or a flickering torch. The animations come from a [sprite asset](/assets/sprite), and the component plays one of them at a time.

## Add it to a canvas

Right-click the canvas and choose **Add**, then **Graphics**, then **Sprite**. In the inspector, choose a sprite asset in the **Sprite** field. The component takes the size of the starting animation.

The canvas shows the first frame of the starting animation. Animations move in the **Game** tab and in the exported game.

## Inspector fields

| Field | What it does |
| --- | --- |
| **Sprite** | The [sprite asset](/assets/sprite) to show. |
| **Starting animation** | The animation shown first. **Sprite default** (the default) uses the one the asset marks as default. This field appears once a sprite is chosen. |
| **Play on open** | On by default. The animation starts playing when the menu opens. |
| **Flip horizontal**, **Flip vertical** | Mirrors the picture around its origin. |
| **Enabled** | On by default. While off, the sprite ignores clicks. |
| **Open sprite** | Opens the sprite asset. |

The sprite also has the [shared fields](/components/#shared-fields), with two differences:

- **X** and **Y** say where the sprite's origin sits. The origin is a point you set for each animation in the sprite editor, such as a character's feet.
- **Width** and **Height** set the scale, measured on the starting animation. Other animations are drawn at the same scale. **Reset size** returns to the starting animation's own size.

## Lua properties and methods

| Name | Type | What it does |
| --- | --- | --- |
| `sprite` | string | The path of the sprite asset. Choosing another sprite plays its default animation from the start. |
| `animation` | string | The name of the current animation. Setting a different name plays that animation from its first frame. Setting the current name changes nothing. |
| `frame` | number | The current frame, where 1 is the first. You can set it to jump to another frame. |
| `playing` | boolean | `true` while the animation is moving. Read only. |
| `finished` | boolean | `true` once an animation that does not loop has ended. Read only. |
| `flipX`, `flipY` | boolean | Mirrors the picture left to right, or top to bottom. |
| `enabled` | boolean | `false` makes the sprite ignore clicks. |
| `start()` | method | Plays the current animation from its first frame. |
| `stop()` | method | Holds the current frame. |
| `resume()` | method | Continues from the held frame. A finished animation stays finished. |
| `click()` | method | Runs `onInteract`, as if the player had clicked. |

Setting `sprite` or `animation` to `nil` returns to the choice made in the inspector. The [shared Lua properties](/components/#shared-lua-properties) also apply.

## Events

| Event | Runs when |
| --- | --- |
| `onInteract()` | The player clicks the sprite. |
| `onFrame(frame, animation)` | Playback reaches a frame. `frame` is its number and `animation` is the animation's name. |
| `onFrameEvent(event)` | Playback reaches a frame that you named an event on in the sprite editor. `event` is that name. |
| `onLoop(animation)` | A looping animation starts over. |
| `onFinish(animation)` | An animation that does not loop reaches its end. |

Sprites also have `onLoad` and the [pointer events](/components/#events). If one of the four playback events raises an error, the error is written to the game console and that event stops running until the menu opens again.

## Example

This script goes on a walking character. It plays a sound on each frame whose event is named `step`.

```lua
function onFrameEvent(event)
  if event == "step" then
    game.playSound("sounds/Step")
  end
end
```

## Related

- [Sprite asset](/assets/sprite)
- [Components](/components/)
- [Events](/scripting/events)
