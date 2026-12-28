# Play and export

You can play your game inside the editor at any time to test it. When it is ready, export it as a web page that players open in a browser.

## Play in the editor

Playing starts from your entry menu, so [set one first](/getting-started/first-project#make-a-menu). Open the **Game** tab and click **Start** in the inspector.

![Game tab](/images/game-tab.png)

While the game runs, these buttons in the inspector control it:

| Button | What it does |
| --- | --- |
| **Stop** | Ends the game. |
| **Pause** / **Resume** | Freezes the game, then continues it. |
| **Back** / **Forward** | Moves through the menus you have visited. |
| **Restart** | Starts again from the entry menu. Values your scripts stored in `game.state` are cleared. |

You can also press **F5** to start a new run from any tab. Press **Shift+F5** on the **Game** tab to stop and return to the tab you started from.

The **Console** in the inspector shows the output of `print` and any script errors. Check it when something in your game does not respond as you expect. The [Game tab](/editor/game) page describes the other controls.

## Export the game

1. Click **Export** on the toolbar.
2. Choose a folder for the exported files. Use an empty folder, because Peach writes the files directly into it.

A message confirms the export and names the folder. If something in the project needs attention, the message also shows the first warning.

![Exported game files](/images/export.png)

The exported folder contains `index.html`, `player.js`, `game.json`, `audio.js`, and a `media` folder. Upload the whole folder to a web server so that players can reach it. You can also open `index.html` from your computer to check the game. See [Export](/editor/export) for what each file is.

## Related

- [Game tab](/editor/game)
- [Export](/editor/export)
- [Shortcuts](/shortcuts)
