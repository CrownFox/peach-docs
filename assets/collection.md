# Collection

A collection is a table of game data, such as items, enemies, or characters. Each row is one entry, and every entry has the same fields. Scripts look entries up while the game runs.

## Create one

1. Right-click a folder in the [project tree](/editor/project-tree) and choose **New collection**. It opens in its own tab with one text field called `Name`.
2. Click **Edit Template** to set up the fields, then click **Done**.
3. Click **Add entry** for each row, and fill in the cells.

![The Items collection tab with the Edit Template and Add entry buttons above a table of four items, where the id column is marked KEY and followed by Name, Type, Description, and Power](/images/collection-editor.png)

Delete an entry with the **×** button at the end of its row.

## The template

The template is the list of fields. **Edit Template** has these controls for each field:

| Control | What it does | Default |
| --- | --- | --- |
| **Master key** | Makes this field the one that identifies each entry. It is marked **KEY** in the table. | The first field |
| Name box | The field's name, which scripts use. | `Field` |
| Type | **Text** or **Boolean** (true or false). | **Text** |
| **Entries must use a preset** | For text fields: each cell becomes a dropdown of the presets. | Off |
| **Preset value**, **Add preset** | For text fields: adds a suggested value. | None |
| **Remove** | Deletes the field and its values. | |

**Add field** adds a field. Renaming a field keeps its values.

## Master key

Scripts find an entry by its master key, so the key works like an ID. Every entry needs a different, filled-in key, and every field needs its own name. The table shows a warning and highlights the cells to fix, and a script cannot load the collection until they are fixed.

## Use it in a game

A script loads a collection by its path: the folders and name shown in the project tree. Loading gives the script its own working copy. Changes to that copy stay in the game, and the collection you edited stays as it is.

This script loads an items collection once, keeps it in `game.state`, and prints the name of one item in the game console. Put it in a button's script field. It expects a collection like the one in the screenshot, at `Collections/Items`: the master key field is `id`, there is a `Name` field, and one entry has the `id` `sword001`.

```lua
function onInteract()
  if not game.state.items then
    game.state.items = game.loadCollection("Collections/Items")
  end
  local sword = game.state.items:get("sword001")
  print(sword:get("Name"))
end
```

A working copy kept in `game.state` is included in save slots, along with its changes. See [Collection in Lua](/scripting/collection) for finding, changing, adding, and removing entries.

## Related

- [Collection in Lua](/scripting/collection)
- [game.loadCollection](/scripting/load-collection)
