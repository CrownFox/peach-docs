# Sprite

A sprite asset holds the animations of one thing in your game, such as a hero's idle, walk, and attack. Each animation is a list of pictures, called frames, shown one after another. A [sprite component](/components/sprite) plays them on screen.

## Create one

There are two ways to start. In both, right-click a folder in the [project tree](/editor/project-tree):

- **Import sprite…** asks for your pictures and makes a sprite from them.
- **New sprite** makes an empty sprite. Then click **Import pictures…** or **New empty animation**.

The sprite opens in its own tab, with the animations on the left, a preview in the middle, and the frames of the selected animation along the bottom.

![The Player sprite tab with seven animations on the left and Idle marked DEFAULT, the preview and its settings in the middle, and six frames along the bottom](/images/sprite-editor.png)

## Import pictures

PNG, JPEG, WebP, and GIF files work. A GIF shows as a still picture.

If you choose several files, each becomes one frame. They are ordered by file name, with numbers read in order, so `walk2` comes before `walk10`.

If you choose one file, pick how to use it:

- **Frame:** the whole picture is one frame.
- **Sprite sheet:** the picture is a grid of frames. Set **Cell width** and **Cell height** to the size of one frame. Cells are read left to right, then top to bottom. Click a cell to leave it out or bring it back. Fully transparent cells start left out. A sheet can have up to 4096 cells.

For a sheet, **One animation** puts all the frames together, and **One animation per row** makes a separate animation from each row.

![The import dialog with Sprite sheet selected, 100 by 100 cells, empty cells hatched, 36 of 48 cells kept, and One animation per row selected](/images/sprite-import.png)

Click **Import** to finish.

### Add more pictures

**Import…** under the animation list adds new animations. **Import frames…** above the frame list adds frames to the selected animation.

### Frames bigger than the canvas

Each animation has a canvas, which is the area its frames are drawn in. The first frame sets its size. Smaller frames are centered on it. When a new frame is wider or taller than the canvas, choose one of these:

- **Resize the canvas** to make room for the frame.
- **Clip the new frame** and drag the window to the part you want to keep.

## Work with animations

Click **New** to add an empty animation, and click an animation to select it. Double-click it to rename it. Right-click it to **Rename**, **Duplicate**, **Set default**, or **Delete** it. The default animation, marked **DEFAULT**, is the one a sprite component plays unless you choose another. Each animation in a sprite needs its own name.

## Animation settings

| Setting | What it does | Default |
| --- | --- | --- |
| **Width**, **Height** | Size of the animation's canvas in pixels, from 1 to 4096. | Size of the first frame |
| **Origin X**, **Origin Y** | The point that a sprite component's **X** and **Y** place, such as a character's feet. You can also drag the marker on the preview. | 0, 0 (top left) |
| **Frames per second** | Speed of the animation, from 0.1 to 120. | 8 |
| **Loop** | Starts the animation again after the last frame. | On |

The preview plays the animation. Use **Play** and **Pause** to control it, and **Zoom** to enlarge it.

## Edit frames

- Click a frame to stop on it.
- Drag a frame to a new place to reorder it.
- Drag a frame onto an animation in the list to move it there.
- Right-click a frame to **Duplicate Frame** or **Delete Frame**. The Delete key also removes the selected frame.

[Undo](/editor/window#undo-and-redo) brings back a deleted frame or animation, along with its pictures.

## Frame events

A frame event is a name you give to a frame, so a script can act at the exact moment the frame appears, such as playing a footstep. Right-click a frame, choose **Add Event**, type a name, and click **Add**. Frames with an event show a small mark.

A sprite component's script receives the name in `onFrameEvent`. This script plays a sound on every frame whose event is `step`. It goes in the sprite component's script, with an audio asset at `Audio/Step`.

```lua
function onFrameEvent(event)
  if event == "step" then
    game.playSound("Audio/Step")
  end
end
```

## Use it in a game

Right-click a canvas and choose **Add**, then **Graphics**, then **Sprite**. In the inspector, choose your asset in the **Sprite** field. [Sprite component](/components/sprite) explains how to choose the starting animation and how scripts change it.

## Related

- [Sprite component](/components/sprite)
- [Image](/assets/image)
- [Audio](/assets/audio)
