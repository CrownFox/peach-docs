# Image

An image asset is a picture you bring into your project. Other parts of the game use it to draw backgrounds, characters, buttons, frames, and tiles. PNG, JPEG, WebP, and GIF files work.

## Import a picture

1. Right-click a folder in the [project tree](/editor/project-tree) and choose **New image**. A window opens on the **Editor** tab.
2. Type a name in **Name**.
3. Click **Import** and choose a picture file.

Peach copies the file into your project, next to the image asset. The original file can be moved or deleted afterwards.

![The image window for Player, with the Name field, a preview of the picture, its size of 128 by 128, the PNG format, and the Import button](/images/image-asset.png)

Double-click an image in the project tree to open its window again.

## Settings

| Setting | What it does |
| --- | --- |
| **Name** | The asset's name in the project tree. |
| **Import** | Chooses the picture. Importing again replaces it everywhere the asset is used. |

Below the preview, the window shows the picture's width and height in pixels and its file format.

## Use it in a game

- An [image component](/components/image) draws the picture on a canvas.
- A [button](/assets/button) asset uses images for how the button looks.
- A [panel](/assets/panel) asset turns an image into a frame that can be any size.
- A [tileset](/assets/tileset) cuts an image into tiles for maps.
- A [book](/assets/book) page can show an image among its text.

To animate pictures, import them into a [sprite](/assets/sprite).

## Related

- [Image component](/components/image)
- [Button](/assets/button)
- [Panel](/assets/panel)
- [Workspace](/editor/workspace)
