# Project tree

The project tree, in the pane labeled **Project**, lists the folders and assets in your game. An asset is one item in the project, such as a menu, an image, or a script. Use the tree to create, open, and organize them. On a menu, scene, or composite tab, the [Layers panel](/editor/layers) shares the left side of the window, below the tree.

![Project tree](/images/project-tree.png)

Folders are listed first, then assets, each in alphabetical order. The tree shows what is inside your project folder, including folders named `out` and `dist`. **Properties** and **Style**, above the tree, open the [game properties](/editor/properties) and the [field style](/editor/style).

The tree hides folders whose names start with a dot, such as `.git`, and folders named `node_modules`. It also hides an [exported game](/editor/export) saved inside the project when that export folder contains no project assets.

## Create a folder or an asset

Assets are created inside folders.

- Right-click empty space in the tree and choose **New folder** to make a folder at the top level.
- Right-click a folder to create something inside it.

The folder menu offers **New folder**, **New menu**, **New scene**, **New tileset**, **New composite**, **New button**, **New panel**, **New image**, **New sprite**, **Import sprite…**, **New audio**, **New script**, **New schematic**, **New mixin**, **New collection**, and **New book**.

A new item appears with its name ready to edit, and a new asset also opens. Type a name and press **Enter**. For an image, audio file, button, or panel, type the name in the **Name** box of the window that opens.

## Open an item

Click an item to select it. Double-click an asset to open it, or double-click a folder to open or close it. The arrow beside a folder also opens and closes it.

The letters beside an asset show its type.

| Letters | Type |
| --- | --- |
| M | [Menu](/assets/menu) |
| Sc | [Scene](/assets/scene) |
| Cp | [Composite](/assets/composite) |
| Ts | [Tileset](/assets/tileset) |
| B | [Button](/assets/button) |
| P | [Panel](/assets/panel) |
| I | [Image](/assets/image) |
| Sp | [Sprite](/assets/sprite) |
| A | [Audio](/assets/audio) |
| S | [Script](/assets/script) |
| Sh | [Schematic](/assets/schematic) |
| Mx | [Mixin](/assets/mixin) |
| C | [Collection](/assets/collection) |
| Bk | [Book](/assets/book) |

The menu that the game starts on is also marked **Entry**.

## Rename, duplicate, or delete

Right-click a folder or asset and choose **Rename**, **Duplicate**, or **Delete**. An asset also has **Open**, and a menu has **Set as entry point**. The [keyboard shortcuts](/shortcuts#project-tree) do the same jobs.

- **Rename** changes the name in the tree and the file name. Anything that uses the asset in the editor stays connected to it. Scripts that refer to an asset by its path, such as `"Menus/Main Menu"`, need the new name. Two items in one folder cannot share a name.
- **Duplicate** makes a copy with "copy" added to its name.
- **Delete** asks you to confirm and cannot be undone. Image and audio files that no other asset uses are removed with it. If you delete the entry menu, set a new one before playing.

[Undo](/editor/window#undo-and-redo) covers changes inside assets. Renaming, duplicating, deleting, and moving items in the tree are outside its history.

## Move items

Drag a folder or asset onto a folder to move it there. If you drop it on an asset, it moves into that asset's folder. To move it to the top level, drop it on empty space or on the **Project** label. A folder cannot be moved into itself. Press **Escape** to cancel a drag.

## Files on disk

Each asset is saved as a JSON file named after it and its type, such as `Title.menu.json`. Imported images, audio, and sprite pictures are saved in the same folder as their asset. The file `project.json` holds the project's title, author, icon, entry menu, and other game-wide settings.

When an edit removes a picture from a sprite and no other asset uses the file, Peach moves it into a hidden `.peach-trash` folder inside the project so that [undo](/editor/window#undo-and-redo) can bring it back. The folder is emptied the next time you open the project after closing Peach or switching to another project.

If a project was saved by a newer version of Peach, the editor warns you that some data may be ignored.

## Related

- [Window](/editor/window)
- [Menu](/assets/menu)
- [Glossary](/glossary)
