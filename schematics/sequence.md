# Sequence

A Sequence node runs two flow paths, one after the other. Use it to keep a long graph tidy, or to carry on after a [Branch](/schematics/branch) or [For loop](/schematics/for-loop).

## Add it

Right-click the graph and choose **Flow**, then **Sequence**.

## Pins

| Pin | Direction | Type | Meaning |
| --- | --- | --- | --- |
| Flow | In | Flow | Runs the node. |
| **Then 0** | Out | Flow | The first path. |
| **Then 1** | Out | Flow | The second path. It starts when the first one is finished. |

A Sequence has two outputs. For three or more paths, wire **Then 1** into another Sequence.

## Lua it compiles to

The Lua of the first path is followed by the Lua of the second. With a **print** node on each path, the graph makes this:

```lua
function onLoad()
  local r_1a2b3c4d = print("First")
  local r_5e6f7a8b = print("Second")
end
```

A [Return](/schematics/return) node ends the whole function. When **Then 0** always reaches one, nothing on **Then 1** runs, so put a Branch in front of the Return.

## Related

- [Branch](/schematics/branch)
- [For loop](/schematics/for-loop)
