# Panel

A panel asset turns a picture into a frame that looks right at any size, such as a dialog box or a background behind text. It uses a 9-panel: the picture is cut into nine pieces, the corners keep their size, and the sides and middle grow to fill the space.

## Create one

1. Import the picture as an [image](/assets/image).
2. Right-click a folder in the [project tree](/editor/project-tree) and choose **New panel**. A window opens on the **Editor** tab.
3. Click **Image** and choose your picture. The picker lists one folder at a time, so select the folder on the left first.
4. Drag the guide lines so the corners of your frame fall inside the corner pieces.

![The panel window for GrayPanel, showing the chosen image, a preview, the guide lines over the image, the four edge sizes, and Edges and Center both set to Tile](/images/panel-asset.png)

Scroll to zoom the picture, and drag with the middle mouse button to move it.

## Settings

| Setting | What it does | Default |
| --- | --- | --- |
| **Name** | The asset's name in the project tree. | |
| **Image** | The picture to cut up. **Clear** removes it. | None |
| **Left**, **Right**, **Top**, **Bottom** | Distance of each guide line from that side of the picture, in the picture's pixels. | 8 |
| **Edges** | **Stretch** or **Tile** the four side pieces. Tiling repeats the piece. | **Stretch** |
| **Center** | **Stretch** or **Tile** the middle piece. | **Stretch** |

## Use it in a game

To draw a frame by itself, right-click a canvas, choose **Add**, then **Graphics**, then **Panel**, and choose your asset in the **Panel** field of the inspector. See [Panel component](/components/panel).

Many other components also have a **Panel** field that draws the asset behind them, including labels, meters, text blocks, text inputs, toggles, sliders, dropdowns, page viewers, and the vertical, horizontal, and grid frames.

## Related

- [Panel component](/components/panel)
- [Button](/assets/button)
- [Image](/assets/image)
