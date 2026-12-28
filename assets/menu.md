# Menu

A menu is one screen of your game, such as a title screen, an inventory, or a battle view. You place [components](/components/) on it and give it a script to control what happens. A menu is one of the three kinds of [canvas](/editor/canvas).

## Create one

Right-click a folder in the [project tree](/editor/project-tree) and choose **New menu**. The menu opens in its own tab.

![The Main Menu canvas with a title and three buttons, the New Game button selected, its layers listed in the Layers panel, its settings in the inspector, and Width, Height, Grid, and Snap along the bottom](/images/menu-canvas.png)

To add a component, right-click the canvas, choose **Add**, pick a group, and then pick the component.

## Choose the entry menu

The entry menu is the first screen the game shows. To choose it, open the menu and click **Set as entry point**. You can also right-click the menu in the project tree and choose **Set as entry point**. The **Game** tab needs an entry menu before it can start.

## Settings

The size and grid settings are along the bottom of the menu tab. You can also resize the menu by dragging the handle at its bottom right corner.

| Setting | What it does | Default |
| --- | --- | --- |
| **Width**, **Height** | Size of the screen in pixels. The smallest menu is 320 × 180. | 880 × 495 |
| **Grid** | Spacing of the editor grid, in pixels. | 16 |
| **Snap** | Lines components up with the grid while you move and resize them. | Off |

## Add a script

The script field at the top of the menu tab holds one [script](/assets/script) or one [schematic](/assets/schematic). Click the field to select a shared one, create one that belongs to this menu, edit it, or remove it.

A menu runs these functions:

| Function | Runs when |
| --- | --- |
| `onLoad()` | The menu opens. |
| `onUpdate(dt)` | Every frame while the menu is on screen. `dt` is the time since the last frame, in seconds. |

**New Script** on a menu writes an empty `onLoad()` and `onUpdate(dt)`. On a [scene](/assets/scene) or [composite](/assets/composite), it also writes an empty `onShow()`, which runs when the scene or composite is first shown. See [Events](/scripting/events) for the mouse events.

## Move between menus

A script changes screens with `game.openMenu`. This script opens the menu at `Menus/Game Menu` when the player clicks a button. Put it on the button, using the button's script field.

```lua
function onInteract()
  game.openMenu("Menus/Game Menu")
end
```

Each time a menu opens, it starts fresh and runs `onLoad` again. Going back through the game's history returns to the earlier visit as the player left it. Keep anything that must carry between menus in `game.state`. See [Visits](/scripting/visits).

A script can also show a menu on top of the current one as a modal with `game.openModal`, and close it with `game.closeModal`. See [game](/scripting/game).

## Related

- [Canvas](/editor/canvas)
- [Menu canvas in Lua](/scripting/menu)
- [Scene](/assets/scene)
- [Composite](/assets/composite)
