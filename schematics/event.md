# Event

An Event node is where a flow starts. It waits for something to happen in the game, such as a click, and then runs the nodes wired after it.

## Add it

Right-click the graph and choose **Events**, then the event you want. The menu lists only the events that the owner of the schematic has.

| Schematic belongs to | Events |
| --- | --- |
| Menu | **onLoad()**, **onUpdate(dt)**, **onMouseDown()**, **onMouseUp()**, **onMouseEnter()**, **onMouseLeave()** |
| Scene or composite | The menu events and **onShow()** |
| Button or image | **onLoad()**, the four mouse events, **onInteract()** |
| Sprite | **onLoad()**, the mouse events, **onInteract()**, **onFrame(frame, animation)**, **onFrameEvent(event)**, **onLoop(animation)**, **onFinish(animation)** |
| Text, text area, toggle, toggle group, slider, dropdown, page viewer | **onLoad()**, the mouse events, **onChange()** |
| Other components | **onLoad()**, the mouse events |
| Book page | **onLoad()** |
| Page condition | **visible()** |
| Page insert or mixin | **value()** |

[Events](/scripting/events) describes when each one happens. A book page's schematic offers **onLoad()**. To run steps when the player edits a field on the page, add **onChange()** to the schematic of the [page viewer](/components/page-viewer).

## Pins

| Pin | Direction | Type | Meaning |
| --- | --- | --- | --- |
| **Then** | Out | Flow | The first thing to do when the event happens. |
| **dt** | Out | Number | On **onUpdate** only: the seconds since the last frame. |
| **frame** | Out | Any | On **onFrame** only: the frame reached. 1 is the first. |
| **animation** | Out | Any | On **onFrame**, **onLoop**, and **onFinish**: the animation name. |
| **event** | Out | Any | On **onFrameEvent** only: the event name on the frame. |

## Lua it compiles to

Each Event node becomes a function with the event's name. An **onInteract** node wired to a [Set](/schematics/set) node makes this:

```lua
function onInteract()
  self.text = "Clicked!"
end
```

The pins **dt**, **frame**, **animation**, and **event** become the function's arguments, as in `function onUpdate(dt)`.

A **visible()** function answers `false` and a **value()** function answers `""` when your flow gives no answer of its own. Use a [Return](/schematics/return) node to give one.

## Use one node for each event

A graph can hold two nodes for the same event, but only one of them runs. To do two things on one event, wire a single Event node into a [Sequence](/schematics/sequence).

## Related

- [Events](/scripting/events)
- [Function](/schematics/function)
- [Schematics](/schematics/)
