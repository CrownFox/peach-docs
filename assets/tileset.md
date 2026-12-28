# Tileset

A tileset cuts one picture into equal squares or rectangles called tiles. You use the tiles to build maps and scenery from small repeating pieces.

## Create one

1. Import the picture that holds your tiles as an [image](/assets/image).
2. Right-click a folder in the [project tree](/editor/project-tree) and choose **New tileset**. A window opens on the **Editor** tab.
3. Click **Image** and choose your picture. The picker lists one folder at a time, so select the folder on the left first.
4. Set **Tile width** and **Tile height** to the size of one tile in the picture.

![The tileset window for Walls, with 32 by 32 tiles, the grid drawn over the picture, several merged pieces outlined, and the Unmerge button](/images/tileset-asset.png)

## Settings

| Setting | What it does | Default |
| --- | --- | --- |
| **Image** | The picture to cut up. **Clear** removes it. | None |
| **Tile width**, **Tile height** | Size of one tile in the picture's pixels. | 16 × 16 |

Cutting starts at the top left of the picture. Leftover pixels at the right and bottom that are too small for a whole tile are ignored. The bottom of the window shows how many columns and rows of tiles there are.

## Merge tiles

Some pictures, such as a tree or a door, are larger than one tile. Merge the cells they cover so you can place them as one piece.

- **Merge:** drag across the cells of the picture.
- **Undo a merge:** click the merged piece, then click **Unmerge**.

Merged pieces cannot overlap. Changing the tile size or the image removes any merge that no longer fits.

## Use it in a game

- A [tile](/components/tile) component shows one tile or one merged piece.
- A [tilemap](/components/tilemap) component is a grid that you paint with tiles.

## Related

- [Tile](/components/tile)
- [Tilemap](/components/tilemap)
- [Image](/assets/image)
