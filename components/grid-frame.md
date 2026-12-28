# Grid frame

A grid frame arranges components in rows and columns, one in each cell, and scrolls in both directions when they do not fit. Use it for an inventory, a level select screen, or a game board. A cell can be left empty.

## Add it to a canvas

Right-click the canvas and choose **Add** > **Layout** > **Grid Frame**. To put a component in it, right-click the grid, or a component already in it, and choose from **Add**. A grid can hold other frames. It cannot hold a [Z field](/components/z-field).

To move an existing component into the grid, drag its row onto the middle of the grid's row in the [Layers panel](/editor/layers#frames-and-z-fields).

## Which cell a component gets

A new component takes the first empty cell, in the order set by **Flow**. The search covers the rows and columns already in use before it starts a new one:

- With **Row, then column**, the grid searches across each row, then starts a new row. While only column 1 is in use, each new component goes below the last.
- With **Column, then row**, the grid searches down each column, then starts a new column. While only row 1 is in use, each new component goes to the right of the last.

Changing **Flow** leaves components that already have a cell where they are. Removing a component leaves its cell empty.

To move a component, select it and change **Row** or **Column** in the inspector. Row 1, column 1 is the top left cell. If you type the cell of another component, the two overlap. Every component inside a grid frame has these two fields in the inspector, whatever kind of component it is.

## Inspector fields

A grid frame has the [shared fields](/components/) and these:

| Field | What it does |
| --- | --- |
| **Panel** | An optional [panel](/assets/panel) drawn behind the contents. |
| **Scrollable** | On by default. Lets the player scroll contents that are larger than the frame. When off, the extra is cut off. |
| **Gap** | The space between cells, in pixels. It starts at 4. |
| **Padding** | The space between the frame's edges and its contents, in pixels. It starts at 0. |
| **Main align** | With **Content** cells, **Center** and **End** move a component down within its cell. |
| **Cross align** | With **Content** cells, **Center** and **End** move a component right within its cell. |
| **Flow** | **Row, then column** (the default) or **Column, then row**. |
| **Cell size** | **Content** (the default) or **Fixed**. |
| **Cell width**, **Cell height** | The size of every cell when **Cell size** is **Fixed**. Both start at 32. |
| **Style** | CSS for the frame, such as `background: #222;`. It is shown when no panel is chosen. |

With **Content** cells, each column is as wide as its widest component and each row as tall as its tallest. Components keep their own size. With **Fixed** cells, every component is resized to fill its cell, and the align fields have no effect.

## Lua

A grid frame has the [shared Lua properties](/components/) and these:

| Name | What it is |
| --- | --- |
| `scrollable` | Whether the player can scroll. |
| `gap`, `padding` | Space in pixels, 0 or more. |
| `alignMain` | `"start"`, `"center"`, `"end"`, or `"space-between"`. |
| `alignCross` | `"start"`, `"center"`, `"end"`, or `"stretch"`. |
| `flow` | `"row"` or `"column"`. |
| `sizing` | `"content"` or `"fixed"`. |
| `cellWidth`, `cellHeight` | The size of a fixed cell, 1 or more. |
| `panel` | The path of the panel. |
| `frameStyle` | The CSS used when there is no panel. |
| `new` | Adds a component in the first empty cell. See [new](/scripting/new). |
| A component's script id | That component inside the grid. |

Every component in a grid, including a [composite slot](/components/composite-slot), also has `setPosition(row, column)`, which you call with a colon. It moves the component to that cell. A component already there moves to the first empty cell. Both numbers must be whole numbers of 1 or more.

Reading a component's `x` and `y` gives the position the grid chose, including for composite slots. Setting them is an error.

## Events

A frame's script receives the [shared events](/components/).

## Example

This script moves a component to the second row and third column when the menu opens. Put it in the menu's script, give the grid the script id `board`, and give an image inside it the script id `mark`.

```lua
function onLoad()
  self.board.mark:setPosition(2, 3)
end
```

## Related

- [Vertical frame](/components/vertical-frame)
- [Horizontal frame](/components/horizontal-frame)
