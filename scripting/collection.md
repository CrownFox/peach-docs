# Collection

A collection object is the working copy of a collection that [`game.loadCollection`](/scripting/load-collection) returns. Use it to look up, change, add, and remove entries while the game runs.

Each entry is found by its **master key**, the field that identifies it. The master key and other text fields hold strings, and Boolean fields hold `true` or `false`. Field names are case-sensitive.

## Collection object

| Property | What it is |
| --- | --- |
| `type` | `"collection"`. Read only. |
| `path` | The collection's path. Read only. |

Call these methods with a colon.

| Method | What it does |
| --- | --- |
| `get(key)` | Returns the entry with that master key, or `nil`. Pass a numeric key in quotes, as `"5"`: a plain number returns `nil`. |
| `find(field, value)` | Returns a list of the entries whose field equals `value` exactly. The list is empty when none match. |
| `set(key, field, value)` | Sets one field of the entry with that key. |
| `add(key)` | Adds an entry with that master key and returns it. Its other text fields are `""` and its Boolean fields are `false`. |
| `remove(key)` | Removes the entry with that key. |
| `save()` | Returns a string that records every change made to this copy. |
| `load(saved)` | Replaces this copy's changes with the ones recorded in a string from `save()`. |

No method lists every entry. To group entries, give them a field with a shared value and use `find`.

## Entries

| Method | What it does |
| --- | --- |
| `entry:get(field)` | Returns the field's value. |
| `entry:set(field, value)` | Sets the field. |
| `entry:remove()` | Removes the entry. |

## Values and errors

The value must match the field. A text field takes a string, so convert a number with `tostring`. A Boolean field takes `true` or `false`. The master key of an entry cannot be changed.

These also raise an error:

- A field name that does not exist.
- `set` or `remove` with a key that no entry has.
- `add` with a key that is already used, empty, or the wrong type.
- Using an entry after it has been removed.
- `load` with a string that is not a collection save. The copy stays unchanged.

## Save and restore changes

A copy kept in `game.state` is saved in [save slots](/scripting/game#save-slots) automatically. Use `save()` and `load()` when you want to store the changes yourself, for example in a [custom save](/scripting/game#custom-save-slots). `save()` returns a string and writes nothing to disk. The string is JSON with three lists: `removed` keys, `added` entries, and `overrides` of changed entries.

## Example

This script records that a sword was found, adds a potion, and prints every rare item. Put it in the menu's script. It expects a collection at `Collections/Items` with a text master key named `id`, a text field `Name`, a Boolean field `Rare`, and an entry with the key `sword001`.

```lua
function onLoad()
  local items = game.loadCollection("Collections/Items")

  local sword = items:get("sword001")
  sword:set("Rare", true)

  local potion = items:add("potion001")
  potion:set("Name", "Potion")
  potion:set("Rare", true)

  for _, entry in ipairs(items:find("Rare", true)) do
    print(entry:get("Name"))
  end

  local changes = items:save()
  local restored = game.loadCollection("Collections/Items")
  restored:load(changes)
  print(restored:get("potion001"):get("Name"))
end
```

## Related

- [game.loadCollection](/scripting/load-collection)
- [Collection asset](/assets/collection)
