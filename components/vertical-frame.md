# Vertical frame

A vertical frame arranges the components inside it from top to bottom, in one or more columns, and scrolls up and down when they do not fit. Use it for lists, such as an inventory or a set of menu choices, so that you do not have to place each entry by hand.

## Add it to a canvas

Right-click the canvas and choose **Add** > **Layout** > **Vertical Frame**.

## Put components in it

Right-click the frame, or a component already in it, and choose from **Add**. A frame can hold other frames. It cannot hold a [Z field](/components/z-field).

The frame places components in the order you add them. With more than one column, it fills a row from left to right and then starts the next row. To change the order, drag rows within the frame in the [Layers panel](/editor/layers#frames-and-z-fields), where the bottom row is placed first. To move an existing component into the frame, drag its row onto the middle of the frame's row.

The frame chooses the position of each component, so you cannot drag one or edit its **X** and **Y**. When **Cross align** is **Stretch**, the frame also sets its width.

## Inspector fields

A vertical frame has the [shared fields](/components/) and these:

| Field | What it does |
| --- | --- |
| **Panel** | An optional [panel](/assets/panel) drawn behind the contents. |
| **Scrollable** | On by default. Lets the player scroll contents that are taller than the frame. When off, the extra is cut off. |
| **Gap** | The space between components, in pixels. It starts at 4. |
| **Padding** | The space between the frame's edges and its contents, in pixels. It starts at 0. |
| **Columns** | How many columns of equal width the components are arranged in. It starts at 1. |
| **Main align** | Where the contents sit from top to bottom when they fit: **Start** (top), **Center**, **End** (bottom), or **Space between**, which spreads the rows apart. |
| **Cross align** | Where each component sits across its column: **Stretch** (the default, fill the width), **Start** (left), **Center**, or **End** (right). |
| **Style** | CSS for the frame, such as `background: #222;`. It is shown when no panel is chosen. |

## Lua

A vertical frame has the [shared Lua properties](/components/) and these:

| Name | What it is |
| --- | --- |
| `scrollable` | Whether the player can scroll. |
| `gap`, `padding` | Space in pixels, 0 or more. |
| `count` | The number of columns, 1 or more. |
| `alignMain` | `"start"`, `"center"`, `"end"`, or `"space-between"`. |
| `alignCross` | `"start"`, `"center"`, `"end"`, or `"stretch"`. |
| `panel` | The path of the panel. |
| `frameStyle` | The CSS used when there is no panel. |
| `new` | Adds a component at the end of the frame. See [new](/scripting/new). |
| A component's script id | That component inside the frame, as in `self.list.first`. |

Reading a component's `x` and `y` gives the position the frame chose, including for a [composite slot](/components/composite-slot). Setting them is an error.

## Events

A frame's script receives the [shared events](/components/).

## Example

This script adds three buttons to a frame when the menu opens. Put it in the menu's script, give the frame the script id `list`, and replace `Buttons/Item` with the path of one of your button assets.

```lua
function onLoad()
  for index = 1, 3 do
    local item = self.list.new.button("Buttons/Item", "item" .. index)
    item.text = "Item " .. index
  end
end
```

## Related

- [Horizontal frame](/components/horizontal-frame)
- [Grid frame](/components/grid-frame)
