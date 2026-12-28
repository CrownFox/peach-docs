# Game

The **Game** tab is where you play your game inside the editor. Use it to test your menus and scripts while you work. The tab is always open, and the game is stopped when you open a project.

![Game tab](/images/game-tab.png)

## Start and stop

To start the game, click **Start** in the inspector. The game begins on the entry menu, which the inspector names beside **Entry point**. **Start** is unavailable while a game is already running, or when no entry menu is set. To set one, open a menu and click **Set as entry point**.

| Button | What it does |
| --- | --- |
| **Start** | Starts the game on the entry menu. |
| **Stop** | Ends the game and clears the navigation list and console. |
| **Pause** / **Resume** | Freezes the game, then continues it. |
| **Restart** | Starts a new run from the entry menu with an empty `game.state` and a cleared console. |

`game.state` is where [scripts](/scripting/game) keep values while the game runs. Save slots written while testing stay on your computer after a restart.

Switching to another tab pauses the game. It continues when you come back, unless you paused it yourself with **Pause**.

You can also press **F5** from any tab to start a new run, and **Shift+F5** on the **Game** tab to stop. See [Shortcuts](/shortcuts#playing-the-game).

## Jump between menus

These controls help you reach the part of the game you want to test. They work while the game is running and not paused.

- **Open menu** goes straight to any menu in the project.
- **Back** and **Forward** move through the menus you have visited.
- **Navigation** lists the visited menus. Click one to return to it.

## How the game is shown

The menu is scaled to fit the tab while keeping its proportions, so there may be black bars at the sides or at the top and bottom. When a script opens a menu on top of another one, the menu underneath is dimmed.

## Console

The **Console** in the inspector shows the text your scripts send to `print`, along with any script errors. The game keeps running after an error. See [Console](/scripting/console) for more.

## Related

- [Play and export](/getting-started/play-and-export)
- [Visits](/scripting/visits)
- [Shortcuts](/shortcuts)
