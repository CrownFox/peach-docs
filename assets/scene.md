# Scene

A scene is a [canvas](/editor/canvas) for a game world, such as a map the player walks around. You show it on screen through a [scene viewer](/components/scene-viewer), which can display part of a scene that is larger than the screen.

## Create one

Right-click a folder in the [project tree](/editor/project-tree) and choose **New scene**. The scene opens in its own tab. Right-click its canvas and choose **Add** to place components.

A scene can hold every component except a scene viewer.

## Show it in your game

1. Open a [menu](/assets/menu) or a [composite](/assets/composite).
2. Right-click the canvas and choose **Add**, then **Layout**, then **Scene viewer**.
3. In the inspector, choose your scene in the **Scene** field.
4. Set **View X**, **View Y**, and **Scale** to pick which part of the scene appears and how large it is.

Two viewers that show the same scene on the same menu share it, so a change made in one appears in the other.

## Settings

| Setting | Where | What it does | Default |
| --- | --- | --- | --- |
| **Width**, **Height** | Bottom of the tab | Size of the scene in pixels. The smallest scene is 32 × 32. | 880 × 495 |
| **Grid**, **Snap** | Bottom of the tab | Grid spacing, and whether components line up with it as you move them. | 16, off |
| **Persistent** | Top of the tab | Keeps the state of the scene when the player changes menus. | Off |
| Script field | Top of the tab | The scene's [script](/assets/script) or [schematic](/assets/schematic). | A new script with empty functions |

## Keep the scene's state

Normally a scene starts fresh every time a menu opens. Turn on **Persistent** for a world that should stay as the player left it, such as a map with opened chests. A persistent scene keeps:

- The values its scripts have set.
- The changes scripts made to its components, including components they added.

The next viewer that shows the scene displays that state, and save slots include it. Restarting the game starts the scene over.

## Scripts

A scene runs these functions:

| Function | Runs when |
| --- | --- |
| `onLoad()` | The scene is set up for a menu visit. A persistent scene runs it only the first time. |
| `onShow()` | A viewer first shows the scene during a menu visit. Going back to that visit keeps it shown, so the function stays quiet. |
| `onUpdate(dt)` | Every frame while a visible viewer shows the scene. `dt` is the time since the last frame, in seconds. |

This script slides a component with the [script id](/components/#shared-fields) `cloud` to the right. It goes in the scene's script.

```lua
function onUpdate(dt)
  self.cloud.x = self.cloud.x + 20 * dt
end
```

[Colliders](/components/collider) in a scene are searched from the scene. A menu script searching the menu finds only the menu's own colliders.

## Related

- [Scene viewer](/components/scene-viewer)
- [Scene canvas in Lua](/scripting/scene)
- [Menu](/assets/menu)
