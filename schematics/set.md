# Set

A Set node changes a value, such as a button's text, whether something is visible, or a score.

## Add it

- For a name the editor already knows, right-click the graph and choose **Set**, then the name. The node arrives filled in.
- For an empty node, choose **Variables**, then **Set**.

A ready-made Set node changes `self`. In the schematic of a book page, the ready-made Set nodes for the [page viewer](/components/page-viewer) change `parent`, which is the viewer showing the page.

## Pins

| Pin | Direction | Type | Meaning |
| --- | --- | --- | --- |
| Flow | In | Flow | Runs the node. |
| **Then** | Out | Flow | What happens after the change. |
| **object** | In | Any | What to change. Type `self`, `game.state`, or `local`, or wire in an [Object](/schematics/object). An empty node starts with `local`. |
| **name** | In | Text | Which value to change. |
| **value** | In | Any | The new value. |

Choose the name from the node's dropdown, or choose **Use input** and type it. The dropdown leaves out values that can only be read, such as `new`, `type`, `name`, the `width` and `height` of a menu or scene, and the `tileset`, `tileX`, and `tileY` of a [tile](/components/tile).

With `local` in **object**, the node changes a value that belongs to this schematic, such as a local [variable](/schematics/variable).

## Type the value

What you type in **value** takes the type of the value being changed. Choose the **name** first: `x` saves a number, `visible` saves true or false, and `text` saves text.

For a name of your own, such as a score in `game.state`, `true` and `false` are saved as true and false, a number is saved as a number, and anything else is saved as text. If you change the name after typing a value, type the value again.

## Example

This graph hides a button when it is clicked. **onInteract** leads to a **Set visible** node with `false` typed in **value**.

```lua
function onInteract()
  self.visible = false
end
```

## Related

- [Get](/schematics/get)
- [Variable](/schematics/variable)
- [Object](/schematics/object)
