# new

`new` creates a component while the game runs. Use it for things whose number or position you only know during play, such as dropped items or a list built from data. The component exists in the running game only, and your saved project stays as it is.

## Where to find new

`new` belongs to the object that will hold the component. In a menu, scene, or composite script, write `self.new`. Other scripts can use, for example, `game.currentMenu.new`.

| Object | Where the component goes |
| --- | --- |
| Menu, scene, composite slot | On that canvas. |
| Frame with a script id | Inside the frame, which arranges it. |
| [Z field](/components/z-field) with a script id | Inside the Z field, with `z` set to `0`. |
| [Scene viewer](/components/scene-viewer) with a script id | In the scene that the viewer shows. |

## Constructors

Call each constructor with a dot. It returns the new component.

| Call | Creates |
| --- | --- |
| `new.image(path, id)` | An [image](/components/image) from an image asset. |
| `new.button(path, id)` | A [button](/components/button) from a button asset. |
| `new.panel(path, id)` | A [panel](/components/panel) from a panel asset. |
| `new.sprite(path, id)` | A [sprite](/components/sprite) from a sprite asset. |
| `new.composite(path, id)` | A [composite slot](/components/composite-slot) with a copy of the composite. |
| `new.scene(path, id)` | A [scene viewer](/components/scene-viewer) showing the scene, at the scene's size. |
| `new.label(text, id)` | A [label](/components/label). The text is `"Label"` when you leave it out. |
| `new.text(text, id)` | A [text input](/components/text). The text is empty when you leave it out. |
| `new.collider(shape, id)` | A [collider](/components/collider). `shape` is `"square"` (the default) or `"circle"`. |

`path` is the asset's [path](/scripting/paths). `id` is the new component's [script id](/scripting/names#script-ids) and is optional. Without it, Peach makes one from the asset or component name, such as `player` and then `player2`.

Frames and Z fields cannot be created with `new`.

A new component starts at `x = 0`, `y = 0`, drawn in front of the others, at the asset's own size.

## Remove a component

`component:remove()` removes a component that a script added. It raises an error for a component placed in the editor. To hide one of those, set its `visible` to `false`.

## How long additions last

Added components stay until the menu is opened again. **Back** and **Forward** keep them. Components added to a [persistent scene](/scripting/scene#persistent-scenes) stay with the scene and are saved in save slots. [Save slots](/scripting/game#save-slots) do not store components added to menus, so add them again in `onLoad`.

## Errors

`new` raises an error when the asset path does not exist, when the script id is already used in the canvas or frame that receives the component, is reserved, or contains other characters, when a composite would contain itself, and when a scene viewer has no scene.

## Example

This script creates a row of three labels when the menu opens. Put it in the menu's script.

```lua
function onLoad()
  for i = 1, 3 do
    local label = self.new.label("Slot " .. i, "slot" .. i)
    label.x = 20 + (i - 1) * 140
    label.y = 20
    label.width = 120
    label.height = 40
    label.fontSize = 24
  end
end
```

## Related

- [New Component node](/schematics/spawn)
- [Components](/components/)
- [Visits](/scripting/visits)
