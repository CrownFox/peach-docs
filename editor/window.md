# Window

The editor window is where you do all of your work. It has a toolbar along the top, the project tree on the left, tabs in the middle, and the inspector on the right. On a menu, scene, or composite tab, the [Layers panel](/editor/layers) appears below the project tree. Drag the divider between them to resize the two.

![Editor window](/images/editor-window.png)

## The title bar

The bar at the very top reads **Peach Game Maker** and has **Minimize**, **Maximize**, and **Close** buttons. While the window is maximized, **Maximize** becomes **Restore**. You can also double-click the title bar to maximize or restore the window.

## The toolbar

The toolbar shows the open project's icon and title, which you set in [Properties](/editor/properties). A globe stands in when the project has no icon.

| Button | What it does |
| --- | --- |
| **New** | Creates a project. |
| **Open** | Opens a project folder. |
| **Recent** | Lists up to eight recently opened projects. |
| **Export** | [Exports](/editor/export) the open project as a web page. It is unavailable while no project is open. |

The right end of the toolbar shows **Saved**, **Saving**, or **Not saved**. Peach saves your changes automatically.

Messages, such as the result of an export or an error, appear in a banner under the toolbar. Click the banner to dismiss it. The bar at the bottom of the window shows the project's folder and whether the game is playing, paused, or idle.

## Create or open a project

When no project is open, the welcome screen offers **New project**, **Open project**, and your **Recent projects**.

To create a project:

1. Click **New** or **New project**.
2. Type a **Name**.
3. Click **Choose folder** and pick the folder that the project should go in. Peach creates a new folder with the project's name inside it.

To open a project, click **Open** and pick the project's folder.

In the **Recent** list, the open project is marked **Current**. Click the **×** beside an entry to remove it from the list. This leaves the project's files where they are.

## Tabs

The **Game** and **Editor** tabs are always first and cannot be closed.

- [**Game**](/editor/game) is where you play your game.
- [**Editor**](/editor/workspace) holds windows for images, audio, buttons, panels, and tilesets, as well as **Properties** and **Input style**.

Menus, scenes, composites, sprites, collections, books, scripts, schematics, and mixins each open in their own tab.

- Click the **×** on a tab to close it. You then return to the tab you used before.
- Drag a tab sideways to move it. Peach remembers the order.
- When there are more tabs than fit, scroll over the tab bar with the mouse wheel.

## The inspector

The inspector shows information and settings for the active tab.

| Active tab | What the inspector shows |
| --- | --- |
| **Game** | The [play controls](/editor/game), the list of visited menus, and the **Console**. |
| **Editor** | The type, name, and location of the focused window. |
| Menu, scene, or composite | The settings of the selected component, [several components](/editor/canvas#edit-several-components-together), or [layer folder](/editor/layers#folder-settings). A scene also shows **Persistent**. |
| Script, schematic, or mixin | Settings for that asset and a reference list of the events, properties, and functions available to it. |
| Sprite, collection, or book | A short explanation of how to use that tab. |

![Inspector with a button selected](/images/inspector-button.png)

## Scroll with the middle button

Drag with the middle mouse button to scroll a panel or list that has a scrollbar, such as the inspector or the project tree. The contents follow the pointer. The script editor keeps its own use of the middle button.

On a canvas, the same drag moves the view. See [Canvas](/editor/canvas#zoom-and-pan) and [Workspace](/editor/workspace#zoom-and-pan).

## Undo and redo

Press **Ctrl+Z** to undo and **Ctrl+Y** or **Ctrl+Shift+Z** to redo (Cmd on a Mac). The whole project shares one history, which holds the last 200 steps.

The history records:

- Changes inside assets, such as adding, editing, moving, resizing, and deleting components, grouping, hiding, and locking [layers](/editor/layers), and edits to schematics, scripts, book pages, collections, sprites, and tilesets.
- The title, author, field style, entry menu, and the list and load order of global scripts.

One mouse drag is one step. Quick repeated changes to one value, such as typing into a field without pausing, are grouped into one step. If a step changes an asset that is not on screen, undoing or redoing it opens that asset.

These are outside the history:

- Creating, renaming, moving, duplicating, and deleting files and folders in the project tree. Such an operation also removes the earlier steps of each asset it changes.
- Importing an image or audio file, and importing or removing the game icon.
- The editor's own layout, such as open tabs, the positions and sizes of windows, open layer folders, and the height of the Layers panel.

The history is emptied when you open another project.

While you type in a text box or the script editor, **Ctrl+Z** undoes your typing there. Click outside the box or the editor to use the project history. In the text of a book page, **Ctrl+Z** always uses the project history. Undo and redo are off on the **Game** tab.

## Related

- [Project tree](/editor/project-tree)
- [Game tab](/editor/game)
- [Editor tab](/editor/workspace)
- [Canvas](/editor/canvas)
- [Layers](/editor/layers)
