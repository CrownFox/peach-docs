# Visits

A visit is one stay on a menu. It begins when the menu opens and holds everything that changes there. Understanding visits tells you which changes are remembered and which start over when the player moves between menus.

## What a visit holds

- Variables that the menu's, composites', and components' scripts create.
- Changes scripts and the player made to components, such as moved items or typed text.
- Components added with [`new`](/scripting/new).
- [Registered keys](/scripting/register-key).
- The page each page viewer is showing.

## Opening a menu

`game.openMenu(path)` starts a new visit with the values set in the editor, and runs `onLoad` again. This also happens when you open the current menu. Opening a different menu adds it to the history and discards the menus ahead of you. Opening the current menu adds no history step.

## Back and Forward

The **Back** and **Forward** buttons on the [Game tab](/editor/game) return to earlier visits. So does choosing a menu in the **Navigation** list. The visit comes back as you left it, and `onLoad` and `onShow` do not run again. The exception is book pages: a page's `onLoad` runs again.

Scripts have no call for going back, and an exported game has no **Back** button. To let players return to a menu, add a button that calls `game.openMenu`, which starts that menu fresh.

## What lasts longer

| Data | How long it lasts |
| --- | --- |
| [`game.state`](/scripting/game#game-state) | Until the game is restarted or a save slot is loaded. |
| [Persistent scenes](/scripting/scene#persistent-scenes) | Until the game is restarted. **Back** does not undo their changes. |
| [Audio players](/scripting/audio-player) | Until the game is stopped or restarted. |
| [Save slots](/scripting/game#save-slots) | Until the player or your script replaces them. |

## Example

This script keeps a count of visits in `game.state` and a separate count for the current visit. Put it in the menu's script.

```lua
thisVisit = 0

function onLoad()
  game.state.total = (game.state.total or 0) + 1
  thisVisit = thisVisit + 1
  print("This visit: " .. thisVisit)
  print("All visits: " .. game.state.total)
end
```

Open the menu twice with `game.openMenu`. `This visit` is `1` both times, while `All visits` goes up to `2`.

## Related

- [game](/scripting/game)
- [Events](/scripting/events)
- [Game tab](/editor/game)
