# Object

An Object node points at a thing in the game, such as the current menu, so that [Get](/schematics/get), [Set](/schematics/set), [Call](/schematics/call), and [New Component](/schematics/spawn) nodes can work with it.

## Add it

Right-click the graph and choose **Objects**, then **Object** or the thing you want by name. The dropdown on the node changes which thing it points at.

| Choice | Points at | In Lua |
| --- | --- | --- |
| **Self** | The thing the schematic belongs to. | `self` |
| **Parent** | The canvas or frame that holds it. Offered in component, page, mixin, and shared schematics. | `parent` |
| **Game** | The running game. | `game` |
| **Current Menu** | The menu being shown. | `game.currentMenu` |
| **Current Modal** | The modal in front, when there is one. | `game.currentModal` |
| **State** | Values kept for the whole play session. | `game.state` |
| A [script id](/scripting/names) | A component on the canvas or inside a frame. | The path to that component, as described below |
| A table name | A named group of functions that a script declares, such as one in a global script. | The name |

The script id choices are offered in the schematic of a menu, scene, composite, or component. The Lua depends on where the schematic is:

| Schematic belongs to | Component | Example in Lua |
| --- | --- | --- |
| Menu, scene, or composite | A component directly on that canvas or in a Z field | `self.title` |
| Menu, scene, or composite | A component `inner` inside a frame `box` | `self.box.inner` |
| Component | Another component on the same canvas or in the same frame | `parent.title` |
| Component | A component `inner` inside a neighboring frame `box` | `parent.box.inner` |
| Frame | A component directly inside that frame | `self.inner` |

Give each frame a script id to reach the components inside it. If two components have the same script id in different frames, the menu shows each one's full path to tell them apart.

## Pins

| Pin | Direction | Type | Meaning |
| --- | --- | --- | --- |
| **value** | Out | Table | The chosen thing. |

## Example

A component changes the text of a neighbor whose script id is `title`. Add **Parent**, wire it into the **object** of a Get node, choose **Use input**, and type `title`. Wire that Get node into the **object** of a Set node whose name is `text` and whose value is `Ready`, and run the Set node from **onLoad**.

```lua
function onLoad()
  parent.title.text = "Ready"
end
```

## Related

- [Get](/schematics/get)
- [Call](/schematics/call)
- [Names](/scripting/names)
