# game.loadCollection

`game.loadCollection` gives your script a working copy of a [collection](/assets/collection), such as a list of items or enemies. Use it before reading or changing the collection's entries. Changes to the copy happen in the running game only, and the collection in your project stays as you wrote it.

## Signature

```lua
game.loadCollection(path)
```

| Argument | What to pass |
| --- | --- |
| `path` | The collection's [path](/scripting/paths), such as `"Collections/Items"`. |

It returns a new [collection object](/scripting/collection).

## Keep one copy

Every call returns a separate copy that starts from the collection in your project. Changes to one copy do not appear in another. To share changes between menus, load once and keep the copy in [`game.state`](/scripting/game#game-state).

A copy kept in `game.state` is included in [save slots](/scripting/game#save-slots) with its changes.

## Errors

`game.loadCollection` raises an error when `path` is not a string or no collection exists there. It also raises an error when the collection has a problem: a field without a name, two fields with the same name, no master key, or entries with a blank or repeated master key.

## Example

This script loads the items the first time it is needed, then reuses the same copy. Put it in the menu's script. It expects a collection at `Collections/Items` with a text master key.

```lua
function onLoad()
  if not game.state.items then
    game.state.items = game.loadCollection("Collections/Items")
  end
end
```

## Related

- [Collection object](/scripting/collection)
- [Collection asset](/assets/collection)
