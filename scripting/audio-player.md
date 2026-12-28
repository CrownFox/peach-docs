# Audio player

An audio player plays an [audio asset](/assets/audio) that your script can pause, loop, fade, and change while it plays. Use players for music and other sounds you want to control. For a short effect that just needs to play once, use `game.playSound`.

## Get a player

`game.audio(name)` returns the player with that name, creating it the first time. The name is any text that is not blank. The same name always refers to the same player, and the player keeps playing when you change menus.

```lua
local music = game.audio("music")
```

## Properties

| Name | What it is | Default |
| --- | --- | --- |
| `sound` | The [path](/scripting/paths) of the audio asset. Set it to `nil` to clear it. | `nil` |
| `loop` | `true` to start over when the sound ends. | `false` |
| `volume` | Loudness from `0` to `1`. Other numbers are moved into that range. Setting it ends a fade. | `1` |
| `time` | The playing position in seconds. | `0` |
| `duration` | The length of the sound in seconds. Read only. | `0` without a sound |
| `playing` | `true` while the sound plays. Read only. | `false` |
| `paused` | `true` while the sound is paused. Read only. | `false` |

Setting `sound` while the player is playing or paused starts the new sound from the beginning. `play()` also starts from the beginning, so set `time` after calling it.

## Methods

Call these with a colon.

| Method | What it does |
| --- | --- |
| `play()` | Plays the sound from the beginning. |
| `pause()` | Pauses the sound where it is. |
| `resume()` | Continues a paused sound. |
| `stop()` | Stops the sound. |
| `fade(volume, seconds)` | Changes the volume gradually to `volume` over `seconds`. `0` seconds changes it at once. |

A fade to `0` stops the sound and leaves `volume` at `0`. Set `volume` again before you play the player again.

## Sounds for the whole game

| Name | What it does |
| --- | --- |
| `game.playSound(path, volume)` | Plays an audio asset once. `volume` is from `0` to `1` and is `1` when you leave it out. |
| `game.volume` | The master volume for all sound, from `0` to `1`. |
| `game.stopAudio()` | Stops every player and one-time sound. |
| `game.pauseAudio()` | Pauses everything that is playing. Sounds started afterwards play normally. |
| `game.resumeAudio()` | Continues the sounds that `game.pauseAudio` paused. |

## Saves and browsers

[Save slots](/scripting/game#save-slots) store the players and `game.volume`, and loading a slot replaces the players with the saved ones. Sounds from `game.playSound` are not saved. To remember which player you were using, store the player in `game.state`, as in `game.state.music = music`. Loading restores the player with that name. If the player has no sound when it is restored, it gets the saved sound, loop, and volume settings.

In a web browser, sound can stay silent until the player clicks or presses a key.

## Errors

These raise an error: a blank player name, a path with no audio asset, `play()` on a player without a sound, a fade volume outside `0` to `1`, a negative fade time, and writing a read-only property. `game.playSound` also raises an error when its volume is outside `0` to `1`.

## Example

This script starts looping music when the menu opens and fades it out when the player clicks a button. It expects an audio asset at `Music/Theme`.

Put this in the menu's script:

```lua
function onLoad()
  local music = game.audio("music")
  if not music.playing then
    music.sound = "Music/Theme"
    music.loop = true
    music.volume = 0.6
    music:play()
  end
end
```

Put this in a button's script:

```lua
function onInteract()
  game.audio("music"):fade(0, 2)
end
```

## Related

- [Audio asset](/assets/audio)
- [game](/scripting/game)
