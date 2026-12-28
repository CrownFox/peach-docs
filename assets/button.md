# Button

A button asset is the look of a button: the pictures it shows normally, while pressed, and while disabled. Many [button components](/components/button) can share one button asset, each with its own text and script.

## Create one

1. Import the pictures you want as [images](/assets/image).
2. Right-click a folder in the [project tree](/editor/project-tree) and choose **New button**. A window opens on the **Editor** tab.
3. Click **Default image** and choose a picture. The picker lists one folder at a time, so select the folder on the left first.

![The button window for MainButton set to 9-panel, showing the three image fields, the preview state, a preview, the guide lines over the image, the four edge sizes, and the Edges and Center choices](/images/button-asset.png)

## Settings

| Setting | What it does | Default |
| --- | --- | --- |
| **Name** | The asset's name in the project tree. | |
| **Static**, **9-panel** | **Static** stretches the whole picture to the button's size. **9-panel** keeps the corners their original size while the middle grows. | **Static** |
| **Default image** | The picture shown normally. | None |
| **Pressed image** | The picture shown while the player holds the button down. | None, which shows the default image |
| **Disabled image** | The picture shown while the button is disabled. | None, which shows the default image |
| **Preview state** | Chooses which of the three pictures the preview shows. | **Default** |

**Clear** removes a chosen picture.

## Set up a 9-panel

A 9-panel cuts the picture into nine pieces with two vertical and two horizontal lines. The corners keep their size, so rounded corners and borders stay sharp on a button of any size.

Choose **9-panel**, then drag the guide lines over the picture, or type the distances. Scroll to zoom the picture, and drag with the middle mouse button to move it.

| Setting | What it does | Default |
| --- | --- | --- |
| **Left**, **Right**, **Top**, **Bottom** | Distance of each line from that side of the picture, in the picture's pixels. | 8 |
| **Edges** | **Stretch** or **Tile** the four side pieces. Tiling repeats the piece. | **Stretch** |
| **Center** | **Stretch** or **Tile** the middle piece. | **Stretch** |

The lines follow the default image, so choose it first. The same lines apply to the pressed and disabled images.

## Use it in a game

Right-click a canvas and choose **Add**, then **Input**, then **Button**. In the inspector, choose your asset in the **Button** field. The button's text, font, **Enabled** setting, and script belong to the [button component](/components/button).

## Related

- [Button component](/components/button)
- [Image](/assets/image)
- [Panel](/assets/panel)
