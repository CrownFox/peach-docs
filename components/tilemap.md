# Tilemap

A tilemap is a grid that you paint with tiles from one or more [tilesets](/assets/tileset). Use it to build floors, walls, and maps. Each cell of the grid is either empty or holds one tile.

## Add it to a canvas

Right-click the canvas and choose **Add**, then **Graphics**, then **Tilemap**. Set **Cell width** and **Cell height** to match your tiles, then resize the tilemap to cover the area you want. Resizing changes the number of cells, and tiles outside the new size are removed.

## Inspector fields

| Field | What it does |
| --- | --- |
| **Cell width**, **Cell height** | The size of one cell in canvas pixels. 16 by default. The tilemap's width and height adjust to a whole number of cells. |
| **Edit tiles** | Starts painting on the canvas. The button then reads **Done painting**. |

The tilemap also has the [shared fields](/components/#shared-fields).

## Paint tiles

You can paint a tilemap placed directly on the canvas, inside a frame, or inside a [Z field](/components/z-field). If the tilemap is empty, select it in the [Layers panel](/editor/layers).

Click **Edit tiles**. A toolbar appears above the canvas. Choose a tileset in its **Tileset** field, click a tile, then paint on the tilemap.

| Control | What it does |
| --- | --- |
| **Paint** | Paints the cells you click or drag across. |
| **Line** | Paints a straight line from where you press to where you release. |
| **Bucket** | Fills a connected area of matching cells. |
| **Eraser** | Makes the current tool empty cells. |
| **Random** | Paints each cell with a random one of the selected tiles. |
| **Show below**, **Show above** | Shows or hides the components drawn behind and in front of the tilemap while you paint. |
| **Open tileset** | Opens the chosen tileset asset. |

To select several tiles, drag a rectangle across them, or Shift-click tiles one at a time. With **Random** off, **Paint** stamps the selected tiles together as one block, while **Line** and **Bucket** use the tile where your selection started.

Click **Done** or press Escape to stop painting. You can switch tilesets as you work, and each cell keeps the tile it was painted with.

## Select a tilemap

Click a painted tilemap on the canvas to select it. The clickable area is the smallest rectangle that surrounds all of its painted tiles. Clicking an empty cell inside that rectangle also selects the tilemap. To click a component behind the tilemap, [lock the tilemap's layer](/editor/layers#lock-layers).

A tilemap with no painted tiles draws nothing, so select it by clicking its row in the [Layers panel](/editor/layers).

## Lua methods

Call both methods with a colon. Cell positions `x` and `y` start at 0 in the top left cell.

| Name | What it does |
| --- | --- |
| `getTile(x, y)` | Returns three values: the tileset path, the column, and the row of the tile in that cell. Returns `nil` for an empty cell or a position outside the map. |
| `setTile(x, y, path, column, row)` | Puts a tile in that cell. `path` is a tileset, and `column` and `row` pick the tile in it, starting at 0. A position outside the map or the tileset raises an error. |

Tiles set by a script last for the current visit to the menu. The [shared Lua properties](/components/#shared-lua-properties) also apply.

## Events

A tilemap has `onLoad` and the [pointer events](/components/#events).

## Example

This script goes on the tilemap. When the menu opens, it places a tile in the third column and fourth row, then prints what is there.

```lua
function onLoad()
  self:setTile(2, 3, "tiles/Dungeon", 0, 1)
  local path, column, row = self:getTile(2, 3)
  print(path)
end
```

## Related

- [Tileset](/assets/tileset)
- [Tile](/components/tile)
- [Canvas](/editor/canvas)
