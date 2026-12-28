# Export

Export turns your project into a web page that runs in a browser. Use it when you want to share your game with players.

![Exported game files](/images/export.png)

## Export your game

1. Click **Export** on the toolbar.
2. Choose a folder. Use an empty one, because Peach writes the files directly into it.

A message under the toolbar names the folder when the export is done, along with the first warning if something could not be exported.

## What is written

| File or folder | What it holds |
| --- | --- |
| `index.html` | The page that players open. It contains a copy of your game's data. |
| `player.js` | The program that runs the game. |
| `game.json` | A separate copy of the game's data. |
| `audio.js` | A copy of your audio, used when the page is opened from your computer. |
| `media/` | Your images, audio files, sprite pictures, and game icon. |

Keep these together when you move or upload the game.

## Run the exported game

Upload the whole folder to a web server. The game starts on your entry menu. If no entry menu is set, the page shows a message saying so, so set one before you export.

You can also open `index.html` straight from your computer to try the game. Sound works this way too, because the page loads it from `audio.js`.

The exported game keeps save slots in the player's browser.

## Related

- [Play and export](/getting-started/play-and-export)
- [Game tab](/editor/game)
- [Properties](/editor/properties)
