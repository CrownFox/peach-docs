# Paths

A path is the text a script uses to name an asset, such as `"Collections/Items"`. Use one with functions such as `game.openMenu` and `game.loadCollection`, and with component properties that choose an asset.

## Write a path

A path is the asset's folders and name, as shown in the [project tree](/editor/project-tree). Separate folders with `/`, do not start with `/`, and leave out the file ending. Capital letters and spaces must match exactly.

| Asset file | Path |
| --- | --- |
| `rooms/Main Menu.menu.json` | `"rooms/Main Menu"` |
| `Collections/Items.collection.json` | `"Collections/Items"` |
| `Books/Journal.book.json` | `"Books/Journal"` |
| `Sprites/Walker.sprite.json` | `"Sprites/Walker"` |

Each call looks for one kind of asset. For example, `game.openMenu("Cave")` looks for a menu named `Cave`, even when a scene has the same name.

## Component properties

Some component properties hold a path, such as the image of an [image](/components/image) component. Reading one gives the path of the asset in use. Setting it changes the asset for the current visit.

Setting a path that has no asset of the right kind raises an error, and the property keeps its value. Setting `nil` returns to the asset chosen in the editor. The `sound` of an [audio player](/scripting/audio-player) is different: `nil` clears it.

## Example

This script changes a picture and then changes it back. Put it in the menu's script. It expects an image component with the script id `portrait` and an image asset at `Art/Happy`.

```lua
function onLoad()
  self.portrait.image = "Art/Happy"
  print(self.portrait.image)
  self.portrait.image = nil
end
```

## Related

- [Project tree](/editor/project-tree)
- [Components](/components/)
