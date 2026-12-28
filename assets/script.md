# Script

A script asset is a file of [Lua](/scripting/scripts) code that you can reuse. Several menus or components can use the same script, and a script can provide functions to the whole game.

## Create one

Right-click a folder in the [project tree](/editor/project-tree) and choose **New script**. The script opens in its own tab, where the editor colors the code and suggests names as you type.

![The Battle Library script open in its tab, with Global checked in the inspector](/images/script-editor.png)

## Shared and local scripts

A script can live in two places:

- A **script asset** appears in the project tree and can be used in many places.
- A **local script** belongs to one menu, scene, composite, or component.

Both are set with the script field of the thing that runs the code. Click the field, choose **Script**, and then:

- **Select Script** to use a script asset.
- **New Script** to write a local script.

The field holds one script or one [schematic](/assets/schematic), so picking a new one replaces the old one after you confirm.

When several things use the same script asset, each runs its own copy, with its own variables.

To clear the field, click it and choose **Remove Script** for a script asset, or **Delete Script** for a local script. You can also click the **×** at the right end of the field. Peach asks you to confirm. Removing a script asset clears the field and keeps the asset in the project. Deleting a local script removes that script.

## Settings

| Setting | What it does | Default |
| --- | --- | --- |
| **Global** | Runs the script when the game starts, before the entry menu, and makes its functions available to every script. | Off |

**Global** is in the inspector while the script's tab is open. The inspector also lists the functions and values available to the script.

## Global scripts

Use a global script for functions that many parts of the game need. A global script runs once each time the game starts.

This global script adds coins to the player's total. Create a script asset, paste it in, and check **Global**.

```lua
function addCoins(amount)
  game.state.coins = (game.state.coins or 0) + amount
end
```

Any other script can then call the function. This one goes in a button's local script:

```lua
function onInteract()
  addCoins(5)
  print(game.state.coins)
end
```

When there are several global scripts, set their order under **Load order** in [Properties](/editor/properties) by dragging them. If two define a function with the same name, the later one wins.

## Related

- [Scripts](/scripting/scripts)
- [Schematic](/assets/schematic)
- [Events](/scripting/events)
- [Properties](/editor/properties)
