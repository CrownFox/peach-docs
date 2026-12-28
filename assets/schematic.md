# Schematic

A schematic lets you give your game behavior by connecting boxes, called nodes. It can be used wherever a [script](/assets/script) can. See [Schematics](/schematics/) for how the nodes work.

## Create one

A schematic can live in two places:

- **A schematic asset**, which many things can share. Right-click a folder in the [project tree](/editor/project-tree) and choose **New schematic**. It starts empty.
- **A local schematic**, which belongs to one menu, scene, composite, or component. Click its script field and choose **Schematic**, then **New Schematic**. It starts with one event node.

To use a schematic asset, click a script field and choose **Schematic**, then **Select Schematic**.

To clear the field, click it and choose **Remove Schematic** for a schematic asset, or **Delete Schematic** for a local schematic. You can also click the **×** at the right end of the field. Peach asks you to confirm. Removing a schematic asset clears the field and keeps the asset in the project. Deleting a local schematic removes that schematic.

![The schematic of a scene, with event, Get, and Set nodes connected by wires, the toolbar above the graph, and a list of the scene's events and properties in the inspector](/images/schematic-editor.png)

## Build a schematic

- Right-click the graph to add a node. Start with an event node, which says when the nodes after it run.
- Drag from one pin to another to connect them.
- Click a node or a wire and press Delete to remove it.
- Drag from empty space to select several nodes, then drag one of them to move them all.
- Right-click a node to cut, copy, duplicate, or delete it.
- Scroll to zoom, and drag with the middle mouse button to move around.

[Work in the graph](/schematics/#work-in-the-graph) lists all the mouse and keyboard controls.

The toolbar has **Grid** to show the grid and **Snap** to line nodes up with it.

For example, to change a button's text when it is clicked, give the button a local schematic with an `onInteract` event, and connect it to a [Set](/schematics/set) node that changes the button's `text`.

## Settings

| Setting | What it does | Default |
| --- | --- | --- |
| **Global** | Runs the schematic when the game starts, before the entry menu, and makes its functions available to every script. | Off |

**Global** appears in the inspector for a schematic asset. Set the order of global scripts and schematics under **Load order** in [Properties](/editor/properties).

## Convert to Script

Peach turns each schematic into Lua before running it. **Convert to Script** replaces the schematic with that Lua so you can continue by typing code. Converting a schematic asset changes it into a script asset, and everything that used it keeps using it.

Right after you convert a local schematic, **Ctrl+Z** brings it back and switches the open tab to the schematic. Press **Ctrl+Y** or **Ctrl+Shift+Z** to redo the conversion and switch the tab to the script. Converting a schematic asset cannot be undone.

## Related

- [Schematics](/schematics/)
- [Script](/assets/script)
- [Properties](/editor/properties)
