# game

`game` is the name scripts use for the running game. Scripts use it to move between menus, keep values that last while the game plays, read the player's input, play sound, and save progress. Every script can use it.

## Overview

| Name | What it does |
| --- | --- |
| `game.currentMenu` | The current [menu](/scripting/menu). A modal does not replace it. |
| `game.currentModal` | The top modal, or `nil`. |
| `game.state` | A table for your game's values. It starts empty. |
| `game.openMenu(path)` | Changes to another menu. |
| `game.openModal(path)` | Opens a menu over the current one. |
| `game.closeModal(modal)` | Closes a modal. |
| `game.getMousePosition()` | The pointer's position. |
| `game.keyDown(key)` | `true` while a key is held. See [Keys](/scripting/keys). |
| `game.registerKey(key, event, fn)` | Runs a function on a key press. See [game.registerKey](/scripting/register-key). |
| `game.loadCollection(path)` | A working copy of a collection. See [game.loadCollection](/scripting/load-collection). |
| `game.audio(name)` | A named [audio player](/scripting/audio-player). |
| `game.playSound(path, volume)`, `game.stopAudio()`, `game.pauseAudio()`, `game.resumeAudio()`, `game.volume` | [Sound for the whole game](/scripting/audio-player#sounds-for-the-whole-game). |
| `game.saveSlot(index, image)`, `game.loadSlot(index)`, `game.slotInfo(index)` | [Save slots](#save-slots). |
| `game.customSaveSlot(index, values, details)`, `game.customLoadSlot(index)`, `game.customSlotInfo(index)` | [Custom save slots](#custom-save-slots). |
| `game.importSaves()`, `game.exportSaves()`, `game.importCustomSaves()`, `game.exportCustomSaves()` | [Save files](#save-files). |

Call these with a dot. When one of them raises an error, you can catch it with `pcall`.

## Menus

`game.openMenu(path)` changes to the menu at that [path](/scripting/paths) and closes any modals. The new menu's `onLoad` runs before the call returns, and the rest of your function still runs. Opening the current menu starts it over. A path with no menu raises an error, and the current menu stays.

## Modals

A modal is a menu shown over the current one, such as a confirmation box. `game.openModal(path)` opens it and runs its `onLoad`. While it is open:

- The menu behind is dimmed and paused.
- Only the top modal receives clicks and keys.
- A modal's script uses `self` for the modal. Other scripts reach it through `game.currentModal`, as in `game.currentModal.ok`.

`game.closeModal(modal)` closes that modal and any opened above it. Pass the modal object, such as `game.currentModal`. It raises an error when the modal is not open. Opening and closing modals does not add a **Back** or **Forward** step.

This script closes a modal when its button is clicked. Put it in the script of a button on the modal's menu.

```lua
function onInteract()
  game.closeModal(game.currentModal)
end
```

This script opens that modal. Put it in the script of a button on another menu. It expects a menu at `Dialogs/Confirm`.

```lua
function onInteract()
  game.openModal("Dialogs/Confirm")
end
```

## Game state

`game.state` is a table that every script shares. It keeps its values when menus change, until the game is restarted or a save slot is loaded.

This script counts visits to a menu. Put it in the menu's script.

```lua
function onLoad()
  game.state.visits = (game.state.visits or 0) + 1
  print("Visits: " .. game.state.visits)
end
```

## Pointer

`game.getMousePosition()` returns a table with `x` and `y` in the pixels of the menu on top. It returns `nil` when the pointer is outside the game view. Over the black bars around the menu, the values can be below `0` or beyond the menu's size.

## Save slots

A save slot records the game so that the player can return to it. Slots are numbered from `1`.

| Call | What it does |
| --- | --- |
| `game.saveSlot(index, image)` | Saves to the slot. `image` is an optional image path to show with it. |
| `game.loadSlot(index)` | Loads the slot. It raises an error when the slot is empty. |
| `game.slotInfo(index)` | Returns a table with `image` and `time`, or `nil` when the slot is empty. `time` is the computer's local time, such as `"2027-01-15T14:30:00"`. |

A save slot stores:

- `game.state`.
- The current menu and the menus behind it, with the changes scripts made to their components, including page viewers and what the player typed on their pages.
- Every [persistent scene](/scripting/scene#persistent-scenes) that has been shown, with its script variables and added components.
- `game.volume` and the audio players.

A save slot does not store modals, script variables outside persistent scenes, or components added to menus with `new`. Put values you need in `game.state`.

Loading a slot closes modals and runs the saved menu's `onLoad` again, after its component changes are restored. Check `game.state` there before you set up components, so that `onLoad` does not overwrite restored values.

The menus behind the saved menu come back with their saved component changes. When the player returns to one with **Back**, its `onLoad` does not run, so variables and keys that `onLoad` set up are missing there.

### Values that can be saved

`game.state` can hold `nil`, booleans, numbers, strings, and tables with string or positive whole number keys. Collections from `game.loadCollection` are saved with their changes. [Audio players](/scripting/audio-player#saves-and-browsers) stored in `game.state` are saved and restored. Functions, menus, components, and collection entries are left out.

You can store the same table in several places. Saving writes a separate copy for each place, so after loading, changing one copy leaves the others as they are. A table cannot contain itself, either directly or through other tables: saving such a table raises an error.

Numbers keep their kind when saved and loaded. A whole number such as `3` loads as `3`, and a decimal number such as `3.0` or `3.5` loads as a decimal number.

This script saves and loads slot 1. Put it in the menu's script. It expects buttons with the script ids `save` and `load`.

```lua
function onLoad()
  game.state.coins = game.state.coins or 0
end

function saveGame()
  game.saveSlot(1)
end

function loadGame()
  if game.slotInfo(1) then
    game.loadSlot(1)
  end
end
```

Put this in the `save` button's script:

```lua
function onInteract()
  game.currentMenu.saveGame()
end
```

Put this in the `load` button's script:

```lua
function onInteract()
  game.currentMenu.loadGame()
end
```

## Custom save slots

Custom slots store only the tables you give them, and loading one changes nothing by itself. They follow the same rules for [values that can be saved](#values-that-can-be-saved). Use them for your own save system or for settings. They are numbered separately from save slots.

| Call | What it does |
| --- | --- |
| `game.customSaveSlot(index, values, details)` | Stores two tables. `details` is for information to show in a load list. |
| `game.customLoadSlot(index)` | Returns the `values` table. It raises an error when the slot is empty. |
| `game.customSlotInfo(index)` | Returns the `details` table, or `nil` when the slot is empty. |

This script stores the player's name and reads it back. Put it in the menu's script.

```lua
function onLoad()
  game.customSaveSlot(1, { name = "Ada" }, { label = "Ada's settings" })
  local values = game.customLoadSlot(1)
  print(values.name, game.customSlotInfo(1).label)
end
```

## Save files

`game.exportSaves()` offers every save slot as a file named `saves.json`, and `game.importSaves()` lets the player choose such a file. Importing replaces all save slots. `game.exportCustomSaves()` and `game.importCustomSaves()` do the same for custom slots with `custom-saves.json`. An import finishes after the player picks the file, so the slots change later than the call. A file of the wrong kind or with damaged contents shows an error in the [console](/scripting/console).

## Related

- [Visits](/scripting/visits)
- [Audio player](/scripting/audio-player)
- [Keys](/scripting/keys)
