# Scene canvas

A [scene](/assets/scene) is a canvas, such as a level or a room, that menus show through [scene viewers](/components/scene-viewer). In the scene's script, `self` is the scene. Use this script for behavior that belongs to the place itself, such as moving enemies or checking collisions.

## Properties and methods

| Name | What it is |
| --- | --- |
| `type` | `"scene"`. Read only. |
| `name` | The name of the scene asset. Read only. |
| `width`, `height` | The size of the scene canvas in pixels. Read only. |
| `new` | Creates components in the scene. See [new](/scripting/new). |
| A script id | The component with that [script id](/scripting/names#script-ids) in the scene. |

`collisionAt(x, y, tags)` and `getMousePosition()` work as they do on a [menu](/scripting/menu#methods), measured in scene pixels. Call them with a colon. `getMousePosition()` also returns `nil` when no viewer is showing the scene. A scene's colliders are separate from the colliders of the menu that shows it.

## Reach a scene from the menu

A menu script reaches the components of a scene through the viewer that shows it, as in `game.currentMenu.camera.hero`. A component's `parent` is the scene, so the scene's variables and functions are reached as `game.currentMenu.camera.hero.parent`.

Two viewers on one menu that show the same scene share one copy of it. A change made through one viewer appears in both.

## Events

A scene's script can use these events, along with the four [pointer events](/scripting/events#clicks-and-the-pointer).

| Event | Runs when |
| --- | --- |
| `onLoad()` | The menu that has a viewer for the scene opens, even if the viewer is hidden. |
| `onShow()` | A visible viewer first shows the scene on this visit to the menu. |
| `onUpdate(dt)` | Every frame while a visible viewer shows the scene. |

## Persistent scenes

A scene normally starts over each time a menu that shows it opens. Check **Persistent** on the scene to keep it: its script variables, component changes, and added components then carry from one menu to the next, and are stored in [save slots](/scripting/game#save-slots).

For a persistent scene:

- `onLoad` runs only the first time the scene appears.
- `onShow` runs on each new visit to a menu that shows it. Returning with **Back** restores the visit and does not run it again.
- [Registered keys](/scripting/register-key) belong to the menu, so register them in `onShow`.
- Restarting the game starts the scene over.

## Example

This script moves a sprite to the right. Put it in the scene's script, and give a sprite in the scene the script id `hero`.

```lua
speed = 60

function onUpdate(dt)
  self.hero.x = self.hero.x + speed * dt
  if self.hero.x > self.width then
    self.hero.x = 0
  end
end
```

This script changes that speed when the player clicks. Put it in the script of a button on a menu that shows the scene in a viewer with the script id `camera`.

```lua
function onInteract()
  game.currentMenu.camera.hero.parent.speed = 180
end
```

## Related

- [Scene asset](/assets/scene)
- [Scene viewer](/components/scene-viewer)
- [Visits](/scripting/visits)
