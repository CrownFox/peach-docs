# Audio

An audio asset is a sound you bring into your project, such as music or a sound effect. Your game's scripts play it. WAV, OGG, and MP3 files work.

## Import a sound

1. Right-click a folder in the [project tree](/editor/project-tree) and choose **New audio**. A window opens on the **Editor** tab.
2. Type a name in **Name**.
3. Click **Import** and choose a sound file.

Peach copies the file into your project, next to the audio asset.

![The audio window for Step, with the Name field, a player with a play button, the length of 1.3 seconds, the WAV format, and the Import button](/images/audio-asset.png)

Use the player in the window to listen to the sound. Below it, the window shows the length and the file format.

## Settings

| Setting | What it does |
| --- | --- |
| **Name** | The asset's name in the project tree. |
| **Import** | Chooses the sound file. Importing again replaces it. |

## Play it in a game

Scripts name a sound by its path: the folders and name shown in the project tree, such as `"Audio/Step"`.

`game.playSound` plays a sound once. The second value is the volume from 0 to 1, and it is 1 if you leave it out. This script plays a sound at half volume when the player clicks a button. Put it in the button's script field.

```lua
function onInteract()
  game.playSound("Audio/Step", 0.5)
end
```

For music, use an [audio player](/scripting/audio-player), which can loop, pause, and fade. Music keeps playing when the menu changes. This script starts looping music when a menu opens. Put it in the menu's script, with an audio asset at `Audio/Theme`.

```lua
function onLoad()
  local music = game.audio("music")
  if not music.playing then
    music.sound = "Audio/Theme"
    music.loop = true
    music:play()
  end
end
```

## Related

- [Audio player](/scripting/audio-player)
- [game](/scripting/game)
- [Workspace](/editor/workspace)
