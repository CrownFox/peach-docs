# Shortcuts

This page lists the keyboard shortcuts in the editor. They work while a project is open. On a Mac, press Cmd where this page says Ctrl. For what the mouse does, see [Canvas](/editor/canvas), [Layers](/editor/layers), and [Window](/editor/window#scroll-with-the-middle-button).

While you are typing in a text box or a script, or have a list box focused, **F5**, **Shift+F5**, **Ctrl+W**, **Ctrl+Tab**, and **Ctrl+Shift+Tab** still work. Other keys, such as **Ctrl+A**, **Ctrl+C**, and **Ctrl+V**, act on the field as usual. [Undo and redo](#undo-and-redo) explains what **Ctrl+Z** does there. Close any open dialog or the **Recent** menu before using a shortcut.

## Playing the game

The running game does not receive these keys.

| Keys | What they do |
| --- | --- |
| **F5** | Opens the **Game** tab and starts a new run from the entry menu. |
| **Shift+F5** | On the **Game** tab, stops the game and returns to the tab you pressed **F5** on. If you started the game another way, it returns to the **Editor** tab. |

## Tabs

| Keys | What they do |
| --- | --- |
| **Ctrl+W** | Closes the active tab and goes back to the tab you used before it. The **Game** and **Editor** tabs cannot be closed. |
| **Ctrl+Tab** | Selects the next tab. |
| **Ctrl+Shift+Tab** | Selects the previous tab. |

## Undo and redo

These work on every tab except **Game**. See [Undo and redo](/editor/window#undo-and-redo) for what they cover.

| Keys | What they do |
| --- | --- |
| **Ctrl+Z** | Undoes the last change to the project. |
| **Ctrl+Y** or **Ctrl+Shift+Z** | Redoes the last change you undid. |

In a text box or the script editor, these keys undo and redo your typing there. With a list box focused, and in the text of a [book](/assets/book) page, they use the project history.

## Project tree

Click in the [project tree](/editor/project-tree) first.

| Keys | What they do |
| --- | --- |
| **F2** | Renames the selected item. |
| **Enter** | Opens the selected asset, or expands or collapses the selected folder. |
| **Delete** | Deletes the selected item after asking you to confirm. |
| **Ctrl+D** | Duplicates the selected item. |
| **Up** / **Down** | Selects the previous or next visible item. |
| **Right** | Expands a closed folder. In an open folder, selects its first item. |
| **Left** | Closes an open folder. Otherwise, selects the folder that contains the item. |

To use the canvas shortcuts again, click the canvas or a row in the [Layers panel](/editor/layers).

## Canvas

These work on a menu, scene, or composite [canvas](/editor/canvas), including after you click in its [Layers panel](/editor/layers), and on a [schematic](/schematics/) graph. They act on everything that is selected: components and layer folders on a canvas, or nodes in a schematic. [Locked](/editor/layers#lock-layers) components can be copied and duplicated, and the keys that move, cut, delete, or reorder leave them in place.

| Keys | What they do |
| --- | --- |
| **Ctrl+A** | Selects all components or nodes. On a canvas, hidden and locked components are skipped. |
| **Escape** | On a canvas, ends tile painting or [Z field](/components/z-field) editing. Otherwise, clears the selection. |
| **Ctrl+C** | Copies the selection. |
| **Ctrl+X** | Cuts the selection. |
| **Ctrl+V** | Pastes what you copied or cut. |
| **Ctrl+D** | Duplicates the selection. A selected layer folder is copied with its contents. |
| **Delete** or **Backspace** | Deletes the selection. A selected layer folder is deleted with its contents. In a schematic, it also deletes a selected wire. |
| **Arrow keys** | Move the selection by 1 pixel. |
| **Shift+arrow** | Moves the selection by one grid step. |
| **Ctrl+[** | Menu, scene, and composite canvases: moves the selected components or folder one step backward. |
| **Ctrl+]** | Menu, scene, and composite canvases: moves the selected components or folder one step forward. |
| **Ctrl+G** | Menu, scene, and composite canvases: [groups the selection](/editor/layers#create-a-folder) into a new layer folder. |
| **Ctrl+Shift+G** | Menu, scene, and composite canvases: ungroups the selected folder, or the folder of the selected component. |
| **F2** | Menu, scene, and composite canvases: renames the selected folder or component in the Layers panel. |
| **Ctrl+0** | Fits the canvas in the view. In a schematic, fits all the nodes, enlarging them no further than 100%. |
| **Ctrl+1** | Sets the zoom to 100%. |

## Editor tab

These work on the windows of the [Editor tab](/editor/workspace).

| Keys | What they do |
| --- | --- |
| **Ctrl+A** | Selects all windows. |
| **Escape** | Clears the selection. |
| **Arrow keys** | Move the selected windows, or the focused window when none is selected, by 1 pixel. |
| **Shift+arrow** | Moves them by the grid size. |
| **Ctrl+0** | Fits all open windows in the view. |
| **Ctrl+1** | Sets the zoom to 100%. |

## Other editors

| Where | Keys | What they do |
| --- | --- | --- |
| [Layers panel](/editor/layers), while renaming a row | **Enter** / **Escape** | Keeps or cancels the new name. |
| [Sprite](/assets/sprite) tab, with a timeline frame focused | **Delete** or **Backspace** | Removes the frame. |
| [Schematic](/assets/schematic) tab, while a key node is waiting for a key | **Escape** | Stops waiting. |
| **Choose tile** dialog | **Enter** / **Escape** | Confirms or cancels the chosen tile. |
| [Book](/assets/book) page text | **Ctrl+B**, **Ctrl+I**, **Ctrl+U** | Makes the selected text bold, italic, or underlined. |
