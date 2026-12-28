# Horizontal frame

A horizontal frame arranges the components inside it from left to right, in one or more rows, and scrolls sideways when they do not fit. Use it for strips such as a toolbar, a hand of cards, or a row of item slots.

## Add it to a canvas

Right-click the canvas and choose **Add** > **Layout** > **Horizontal Frame**. A new horizontal frame is small (64 by 48 pixels), so resize it.

## Put components in it

Right-click the frame, or a component already in it, and choose from **Add**. A frame can hold other frames. It cannot hold a [Z field](/components/z-field).

The frame places components in the order you add them. With more than one row, it fills a column from top to bottom and then starts the next column. To change the order, drag rows within the frame in the [Layers panel](/editor/layers#frames-and-z-fields), where the bottom row is placed first. To move an existing component into the frame, drag its row onto the middle of the frame's row.

The frame chooses the position of each component, so you cannot drag one or edit its **X** and **Y**. When **Cross align** is **Stretch**, the frame also sets its height.

## Inspector fields

A horizontal frame has the [shared fields](/components/) and these:

| Field | What it does |
| --- | --- |
| **Panel** | An optional [panel](/assets/panel) drawn behind the contents. |
| **Scrollable** | On by default. Lets the player scroll contents that are wider than the frame. When off, the extra is cut off. |
| **Gap** | The space between components, in pixels. It starts at 4. |
| **Padding** | The space between the frame's edges and its contents, in pixels. It starts at 0. |
| **Rows** | How many rows of equal height the components are arranged in. It starts at 1. |
| **Main align** | Where the contents sit from left to right when they fit: **Start** (left), **Center**, **End** (right), or **Space between**, which spreads the columns apart. |
| **Cross align** | Where each component sits within its row: **Stretch** (the default, fill the height), **Start** (top), **Center**, or **End** (bottom). |
| **Style** | CSS for the frame, such as `background: #222;`. It is shown when no panel is chosen. |

## Lua

A horizontal frame has the [shared Lua properties](/components/) and these:

| Name | What it is |
| --- | --- |
| `scrollable` | Whether the player can scroll. |
| `gap`, `padding` | Space in pixels, 0 or more. |
| `count` | The number of rows, 1 or more. |
| `alignMain` | `"start"`, `"center"`, `"end"`, or `"space-between"`. |
| `alignCross` | `"start"`, `"center"`, `"end"`, or `"stretch"`. |
| `panel` | The path of the panel. |
| `frameStyle` | The CSS used when there is no panel. |
| `new` | Adds a component at the end of the frame. See [new](/scripting/new). |
| A component's script id | That component inside the frame, as in `self.hotbar.potion`. |

Reading a component's `x` and `y` gives the position the frame chose, including for a [composite slot](/components/composite-slot). Setting them is an error.

## Events

A frame's script receives the [shared events](/components/).

## Example

This script centers the contents of a frame and adds a picture to it. Put it in the menu's script, give the frame the script id `hotbar`, and replace `Items/Potion` with the path of one of your image assets.

```lua
function onLoad()
  self.hotbar.alignMain = "center"
  self.hotbar.new.image("Items/Potion", "potion")
end
```

## Related

- [Vertical frame](/components/vertical-frame)
- [Grid frame](/components/grid-frame)
