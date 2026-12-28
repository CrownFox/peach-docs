# Tile

A tile component shows one tile from a [tileset](/assets/tileset), which is a picture divided into a grid of equally sized cells. Use it to place a single object, such as a door or a chest. To build whole floors and maps, use a [tilemap](/components/tilemap).

## Add it to a canvas

1. Right-click the canvas and choose **Add**, then **Graphics**, then **Tile**.
2. In the inspector, choose a tileset in the **Tileset** field. The component takes the size of one cell.
3. Click **Choose tile**, click a cell, and click **Use this tile**.

## Inspector fields

| Field | What it does |
| --- | --- |
| **Tileset** | The [tileset](/assets/tileset) the tile comes from. |
| **Choose tile** | Opens the tileset picture so you can pick a cell. The inspector then shows its column and row, counted from 0 at the top left. |
| **Open tileset** | Opens the tileset asset. |

The tile also has the [shared fields](/components/#shared-fields). **Reset size** returns it to the size of one cell.

A tileset can merge several cells into one larger picture, such as a tall tree. If the cell you choose is part of such a picture, the whole picture is shown. The chosen cell fills the component's rectangle and the rest extends beyond it.

Click the tile on the canvas to select it. The clickable area is the rectangle around the tile's picture, including any part that extends beyond the component's own rectangle. To click a component behind the tile, [lock the tile's layer](/editor/layers#lock-layers). You can also select the tile in the [Layers panel](/editor/layers).

## Lua properties and methods

| Name | Type | What it does |
| --- | --- | --- |
| `setTile(path, column, row)` | method | Shows another tile. `path` is a tileset, and columns and rows start at 0. Call it with a colon. A position outside the tileset raises an error. |
| `tileset` | string | The path of the current tileset. Read only. |
| `tileX`, `tileY` | number | The current column and row. Read only. |

The [shared Lua properties](/components/#shared-lua-properties) also apply.

In a schematic, the [Get](/schematics/get) node offers `tileset`, `tileX`, and `tileY` for reading. To change which tile is shown, use a [Call](/schematics/call) node with `setTile`.

## Events

A tile has `onLoad` and the [pointer events](/components/#events).

## Example

This script goes on a tile that looks like a closed door. Pressing the mouse on it switches to the tile in column 1, where this tileset keeps the open door.

```lua
function onMouseDown()
  self:setTile("tiles/Dungeon", 1, 0)
end
```

## Related

- [Tileset](/assets/tileset)
- [Tilemap](/components/tilemap)
- [Components](/components/)
