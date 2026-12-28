# Image

An image component shows a picture from an [image asset](/assets/image). Use it for backgrounds, portraits, icons, and any other still picture, including one the player can click.

## Add it to a canvas

Right-click the canvas and choose **Add**, then **Graphics**, then **Image**. In the inspector, choose a picture in the **Image** field. The component takes the picture's size.

## Inspector fields

| Field | What it does |
| --- | --- |
| **Image** | The [image asset](/assets/image) to show. |
| **Fit** | How the picture fills the component. **Stretch** (the default) scales one copy to the component's size. **Tile** repeats the picture to fill the space, with one picture pixel per screen pixel. |

The image also has the [shared fields](/components/#shared-fields). **Reset size** returns it to the picture's size.

An image with no picture chosen draws nothing in the game and can still be clicked, so you can use it as an invisible clickable area.

## Lua properties and methods

| Name | Type | What it does |
| --- | --- | --- |
| `image` | string | The path of the image asset, such as `"characters/Hero"`. |
| `enabled` | boolean | `false` makes the image ignore clicks. |
| `click()` | method | Runs `onInteract`, as if the player had clicked. It does nothing while the image is hidden or disabled. |

The [shared Lua properties](/components/#shared-lua-properties) also apply.

## Events

`onInteract()` runs when the player clicks the image. Images also have `onLoad` and the [pointer events](/components/#events).

## Example

This script goes on the image. Each click swaps the picture between an open and a closed chest.

```lua
local open = false

function onInteract()
  open = not open
  if open then
    self.image = "items/ChestOpen"
  else
    self.image = "items/ChestClosed"
  end
end
```

## Related

- [Image asset](/assets/image)
- [Components](/components/)
