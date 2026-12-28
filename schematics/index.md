# Schematics

A schematic is a way to make things happen in your game by connecting boxes with lines, without typing code. When the game runs, the schematic is turned into Lua, the language of [scripts](/scripting/scripts). You can use a schematic on a menu, scene, composite, component, book page, or mixin, wherever you could use a script.

![A scene schematic in which a press of the pointer adds a composite, then three Set nodes give it x, y, and z from the pointer position](/images/schematic-editor.png)

## Nodes, pins, and wires

A **node** is one box in the schematic. Each node does one job, such as waiting for a click or adding two numbers. The title at the top of the box names the job.

A **pin** is a small connector on the side of a node. Pins on the left are inputs: they take something in. Pins on the right are outputs: they give something out.

A **wire** is a line from an output pin to an input pin. There are two kinds.

| Kind | Looks like | What it carries |
| --- | --- | --- |
| Flow wire | A white line between arrow-shaped pins | The order of actions. The game follows it from node to node. |
| Data wire | A colored line between round pins | A value, such as a number or some text. |

Follow the flow wires to read what happens first, second, and third. A node that only works out a value, such as **Add** or **Get**, has round pins only. It does its work when a node that needs its value runs.

## Pin colors

The color of a pin shows the type of value it holds. A wire takes the color of the output it starts from.

| Color | Type | Meaning |
| --- | --- | --- |
| White arrow | Flow | What happens next. |
| Red | Boolean | True or false. |
| Pink | Number | A number, such as `3` or `0.5`. |
| Green | Text | Letters and words. Programmers call this a string. |
| Blue | Table | A group of named values. A menu, a component, and `game.state` are tables. |
| Light blue | Any | A value of any type. |
| Gray | Custom | A type that a script names itself, such as `battler`. |

A wire always starts at an output and ends at an input. Flow pins connect to flow pins. Two data pins can be connected when they hold the same type, or when either one is light blue. [As table](/schematics/as-table) turns a gray or other colored output into a blue one.

## Build your first graph

This graph changes a button's label when the player clicks it.

1. Open a menu. Right-click its canvas and choose **Add**, then **Input**, then **Button**.
2. Select the button. In the inspector, click the field that reads **No script**, then choose **Schematic**, then **New Schematic**. The schematic opens in its own tab with an **onLoad** node in it.
3. Right-click an empty part of the graph and choose **Events**, then **onInteract()**. This [event](/schematics/event) node starts the flow when the button is clicked.
4. Click the **onLoad** node and press `Delete`. This graph does not use it.
5. Right-click to the right of it and choose **Set**, then **text**. This [Set](/schematics/set) node changes the button's label.
6. Drag from the white arrow beside **Then** on **onInteract** to the white arrow on the left of the **Set text** node.
7. In the **value** field of the Set node, type `Clicked!` and press `Enter`.
8. If you see **Set as entry point** above the menu's canvas, click it, so the game starts on this menu.
9. Open the **Game** tab, press **Start**, and click the button.

The schematic becomes this Lua:

```lua
function onInteract()
  self.text = "Clicked!"
end
```

`self` means the thing the schematic belongs to, here the button.

## Create or open a schematic

A schematic can belong to one place, or be its own [asset](/assets/schematic) that several places share.

| To | Do this |
| --- | --- |
| Make one for a component | Select the component and click its script field in the inspector. Choose **Schematic**, then **New Schematic**. |
| Make one for a menu, scene, or composite | Use the script field above the canvas. |
| Make a shared one | Right-click a folder in the project tree and choose **New schematic**. |
| Use a shared one | Click a script field, then choose **Schematic**, then **Select Schematic**. |
| Open one again | Click the script field and choose **Edit Schematic**, or double-click the schematic asset. |

A script field holds one script or one schematic. Choosing a new one replaces the old one after you confirm.

The **Events** menu depends on what uses the schematic. A shared schematic that nothing uses yet has no **Events** menu. Assign it to a menu or component first.

A shared schematic can also run for the whole game: open it and turn on **Global** in the inspector. Every script and schematic can then use its [functions](/schematics/function). See [Properties](/editor/properties) for the order global files load in.

## Work in the graph

| To | Do this |
| --- | --- |
| Add a node | Right-click an empty part of the graph and pick from the menu. |
| Select nodes | Click a node. `Shift`-click or `Ctrl`-click adds or removes a node. Drag from empty space to draw a box, which selects every node it touches. Hold `Shift` or `Ctrl` to add to the selection. `Ctrl+A` selects all nodes, and `Escape` clears the selection. |
| Move nodes | Drag a node by its title or body. All selected nodes move together. Arrow keys move them by 1 pixel, and `Shift`+arrow by one grid step. |
| Resize a node | Drag its bottom-right corner. |
| Connect pins | Drag from one pin to another. The line jumps to a matching pin nearby. |
| Move or remove a wire | Drag it off the input pin it is plugged into. Drop it on another pin, or on empty space to remove it. |
| Delete nodes or a wire | Select them and press `Delete` or `Backspace`, or right-click a node and choose **Delete**. |
| Copy nodes | Press `Ctrl+C` to copy, `Ctrl+X` to cut, `Ctrl+V` to paste, or `Ctrl+D` to duplicate. |
| Move around | Drag with the middle mouse button, starting anywhere. |
| Zoom | Turn the mouse wheel, from 20% to 250%. Double-click the middle button or press `Ctrl+1` for 100%. Press `Ctrl+0` to fit all the nodes in view. |

On a Mac, press Cmd for `Ctrl`.

Right-click a node for **Cut**, **Copy**, **Duplicate**, and **Delete**. These apply to all selected nodes when you right-click one of them. After you copy nodes, **Paste** appears when you right-click empty space.

Copies keep the wires among the copied nodes. You can paste them into another schematic. Each paste of the same copy lands a step further along.

The **Grid** box above the graph shows or hides the grid. The **Snap** box lines nodes up to the grid. When you drag several nodes, the one you drag snaps and the others keep their places around it.

Press `Ctrl+Z` to reverse a change. See [Undo and redo](/editor/window#undo-and-redo).

An input pin takes one wire. A flow output also takes one wire. A data output can feed as many inputs as you like.

## Type a value on a node

A data input with no wire shows a field. The node uses what you type there. A field is saved when you press `Enter` or click somewhere else.

The kind of value saved depends on the pin:

- A pink (number) pin saves a number.
- A red (boolean) pin saves true when you type `true`, and false for anything else.
- A green (text) pin saves exactly what you type.
- A light blue (any) pin saves `true` and `false` as true and false, a number such as `5` or `-2.5` as a number, and anything else as text.

Two light blue pins follow the value they work with. The **value** of a [Set](/schematics/set) node takes the type of the value being changed, so digits typed for a button's `text` stay text. On a [Compare](/schematics/compare) node, a pin takes the type of whatever is wired into the other one.

To put digits into a light blue pin as text, wire in a [Text](/schematics/literal) node.

## How a graph runs

- A flow starts at an [Event](/schematics/event) node or a [Function](/schematics/function) node. A node with arrow pins does nothing until a flow wire leads to it from one of those.
- [Variable](/schematics/variable) and [Property](/schematics/property) nodes work without any wire.
- A [Call](/schematics/call) or [New Component](/schematics/spawn) node makes its result when the flow reaches it. Put it earlier in the flow than the nodes that use the result.
- The Lua for a result has a generated name, such as `r_1a2b3c4d`. The names in your game will differ from the ones in these pages.
- A script error is shown in the console on the **Game** tab.

## Turn a schematic into a script

**Convert to Script**, above the graph, replaces the schematic with the Lua it makes. This happens as soon as you click it. Converting a shared schematic turns the asset into a script asset, and everything that used it now uses the script.

Right after you convert a schematic that belongs to one place, **Ctrl+Z** brings it back and switches the open tab to the schematic. Press **Ctrl+Y** or **Ctrl+Shift+Z** to redo the conversion and switch the tab to the script. Converting a shared schematic cannot be undone.

## All nodes

The first column is the right-click menu where you find the node.

| Menu | Nodes |
| --- | --- |
| **Events** | [Event](/schematics/event) |
| **Flow** | [Branch](/schematics/branch), [Sequence](/schematics/sequence), [For loop](/schematics/for-loop), [Return](/schematics/return) |
| **Variables** | [Variable](/schematics/variable), [Property](/schematics/property), [Get](/schematics/get), [Set](/schematics/set) |
| **Functions** | [Function](/schematics/function), [Lua](/schematics/lua) |
| **Objects** | [Object](/schematics/object), [New Component](/schematics/spawn) |
| **Call** | [Call](/schematics/call), including **print** |
| **Get**, **Set** | Ready-made [Get](/schematics/get) and [Set](/schematics/set) nodes, one for each name you can read or change |
| **Data** | [Text, Number, True, False](/schematics/literal), [Math](/schematics/math), [Compare](/schematics/compare), [Logic](/schematics/logic), [As table](/schematics/as-table), [Table](/schematics/table), [Key](/schematics/key) |

## Related

- [Schematic asset](/assets/schematic)
- [Scripts](/scripting/scripts)
- [Events](/scripting/events)
- [Names](/scripting/names)
