# Scene viewer

A scene viewer shows part of a [scene](/assets/scene) inside a menu or composite, like a camera looking at a game world. Use it to show a world that is larger than the screen, or to keep a world separate from the buttons and text around it.

## Add it to a canvas

Right-click the canvas and choose **Add** > **Layout** > **Scene viewer**. Then choose a scene in the **Scene** field. A scene cannot contain a scene viewer, so the **Add** menu of a scene canvas leaves it out.

Clicking inside the viewer on the canvas selects the viewer. To change what is in the scene, open the scene.

## Inspector fields

A scene viewer has the [shared fields](/components/) and these:

| Field | What it does |
| --- | --- |
| **Scene** | The scene to show. |
| **View X**, **View Y** | The point of the scene that appears at the top left of the viewer, in scene pixels. Both start at 0. |
| **Scale** | How large each scene pixel is drawn, as a whole number of 1 or more. A scale of 2 draws each scene pixel twice as wide and twice as tall. |
| **Scale with the viewer** | On by default. See below. |
| **Open scene** | Opens the chosen scene in its own tab. |

**Width** and **Height** set the size of the viewer on the menu. **Scale with the viewer** decides what happens when the game window is larger or smaller:

- When it is on, the picture grows and shrinks with the window, and the viewer always shows the same amount of the scene. **Scale** is measured in menu pixels.
- When it is off, a scene pixel stays the same size on the screen, so a larger window shows more of the scene. **Scale** is measured in screen pixels.

## Lua

A scene viewer has the [shared Lua properties](/components/) and these:

| Name | What it is |
| --- | --- |
| `scene` | The path of the scene. |
| `viewX`, `viewY` | The point of the scene at the top left of the viewer. |
| `scale` | A whole number of 1 or more. |
| `viewWidth`, `viewHeight` | How many scene pixels the viewer shows. These values change when a script resizes the viewer or when the frame holding it changes its size. Read only. |
| A component's script id | That component in the scene, as in `game.currentMenu.camera.hero`. |
| `new` | Adds a component to the scene. See [new](/scripting/new). |

Two viewers that show the same scene share one running copy of it, so a change made through one appears in both. The scene's own script updates while a visible viewer shows it. To keep a scene's state when the menu changes, make the [scene](/assets/scene) persistent.

## Events

A scene viewer's script receives the [shared events](/components/). It has no `onUpdate`, so move the camera from the script of the menu or composite that holds it.

## Example

This script keeps the camera centered on a character. Put it in the menu's script. Give the scene viewer the script id `camera`, and give an [image](/components/image) in the scene the script id `hero`.

```lua
function onUpdate(dt)
  local camera = self.camera
  local hero = camera.hero
  camera.viewX = hero.x + hero.width / 2 - camera.viewWidth / 2
  camera.viewY = hero.y + hero.height / 2 - camera.viewHeight / 2
end
```

## Related

- [Scene](/assets/scene)
- [Scene canvas](/scripting/scene)
