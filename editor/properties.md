# Properties

The **Properties** window holds the settings that apply to your whole game: its title, author, and icon, and the order in which global scripts load. To open it, click **Properties** at the top of the project tree. It opens on the [Editor tab](/editor/workspace).

![Properties](/images/properties.png)

## Settings

| Setting | What it does |
| --- | --- |
| **Title** | The name of your game. It appears on the toolbar, in the recent projects list, and as the title of the exported web page. It cannot be left empty. |
| **Author** | Your name. It is stored in the exported web page. |
| **Import icon** | Chooses a PNG, JPEG, WebP, or GIF picture as the game's icon. The icon appears on the toolbar and as the exported page's browser tab icon. |
| **Remove** | Removes the icon. |
| **Load order** | The order of the global scripts and schematics. |

Changing the title does not rename the project folder. An [exported](/editor/export) game uses the title to find its save files, so players lose access to earlier saves if you change the title between releases.

## Load order

A global [script](/assets/script) or [schematic](/assets/schematic) runs when the game starts, before the entry menu, and every other script can use its functions. To make one global, open it and check **Global** in the inspector. It then appears in **Load order**.

Drag the names to reorder them. If two of them define a function with the same name, the one lower in the list replaces the one above it.

## Choosing the starting menu

The menu the game starts on is set on the menu itself. Open the menu and click **Set as entry point**, or right-click it in the project tree and choose **Set as entry point**.

## Related

- [Style](/editor/style)
- [Script](/assets/script)
- [Schematic](/assets/schematic)
