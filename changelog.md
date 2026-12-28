# Changelog

This page lists what each version of Peach Game Maker changed compared with the version before it.

## 0.4.0

### Added

#### Schematics

- Schematics are node graphs that compile to Lua.
- A schematic asset can be shared or global.
- Anything that can have a script can have a schematic instead.
- **Convert to Script** replaces a graph with its Lua. A script cannot be converted to a schematic.
- Undoing the conversion of a local schematic switches its open tab back to the schematic, and redoing switches the tab to the script.
- Duplicating a book page copies its schematic, including the schematics of its conditions and evaluates.
- The graph has a grid, snap, resizable nodes, inputs on the node, and drag-to-connect.
- With **Snap** on, a new node takes the nearest grid size that still fits its pins.
- Right-click the graph to add a node from a categorized menu.
- Right-click a node to cut, copy, duplicate, or delete it.
- A node shows its title, then its inputs and outputs. Input labels are the argument names.
- Pin labels follow changes to the node: a Function node's output shows the new name of a renamed argument, and a New Component node's input shows the setting for the chosen component type.
- Flow pins are arrows.
- Data pins and wires are colored by type: boolean red, number pink, string green, table blue, and any light blue.
- Nodes have a dark glass title bar and a dark body. A selected node has a peach outline.
- The title bar shows the category color as an inner shine: Events peach, Flow gold, Variables teal, Functions violet, Objects steel blue, Call coral, and Data olive.
- Event and Function nodes have square top corners and rounded bottom corners.

#### Schematic nodes

- Object nodes output `game`, `self`, `parent`, and the other tables.
- An Object node for a component on the canvas uses `self` in a canvas schematic and `parent` in a component schematic. It reaches a component inside a frame through that frame, as in `self.box.inner`.
- A New Component node creates a component for the visit. It takes a parent object, `self` by default, and a component type.
- New Component compiles to `self.new.composite(...)` or the matching constructor. It takes the place of `self.new` in the **Objects** menu.
- A Get node chooses a member of a table.
- A Set node takes an object, a name, and a value.
- Get and Set list the names already known for a table, including a name that a Set node wrote on it.
- Set leaves out protected members such as `new`, `type`, `name`, a canvas's `width` and `height`, and a tile's `tileset`, `tileX`, and `tileY`. Get offers these read-only tile properties.
- In a book page's schematic, ready-made Get and Set nodes for page viewer properties use `parent`, the page viewer. A page's schematic offers the **onLoad()** event.
- **Use input** lets you type a name. Choosing a known name hides the input.
- A wire into the name pin hides both the dropdown and the input.
- A Call node takes an object and a function chosen on the node.
- A value typed on a node is saved in the type its pin takes, so numbers stay numbers and text stays text.
- The **Call** node named after one of your own functions passes it only its arguments.
- A Return node can end any path, including one that leads straight from **visible()** or **value()**.
- A known result, such as the one from `getMousePosition`, carries its members into the next node.
- A Property node and a Variable node declare properties and variables.
- A Variable node has a separate value input and value output. The output uses the node's type, so it can be wired into Get, Set, and Call.
- A variable is local or public. A local variable stays in its schematic and appears in that schematic's Get and Set menus, and on Get and Set nodes whose object is `local`.
- A public variable is stored on `self` and appears with the other members of `self`.
- A Function node takes a name. Right-click it to add an argument, which has a name, a type, and a value pin. Right-click an argument to delete it.
- A Return node takes a type, and Call uses that type for the function's result.
- A Table node is a data node. Right-click it to add a property, which has a name and a value input. Right-click a property to delete it.
- A Table node outputs a table, so a Variable node can hold it.
- A Key node listens for a key press and outputs its name, such as `BTN_Q`, for `game.registerKey` or a stored value.

#### Schematics and global scripts

- Global scripts give schematics their tables and functions.
- A table such as `battleLib` is an object. Get, Set, and Call use its fields and functions.
- A nested table such as `game.state.battleData` keeps its fields.
- A `nil` value has the type `any`.
- `---@types` on a function or return line names the types, in order. A missing type is `any`.
- A pin with a custom type is gray. It connects to the same type or to `any`.
- An As table node presents such a value as a table, so that Get, Set, and Call can use it.
- A Call node has one output for each return value.
- Wiring an object into a Call node lists that object's functions. The dropdown lists the object's built-in functions together with the functions you wrote for it.
- Besides **Call** and **print**, the **Call** menu lists only the functions of `self`. Those nodes keep the function's name and have no object pin or function dropdown.
- A placed object with a script id offers its own script properties, fields, and functions. For an object inside a frame, scripts and schematics reach it through the frame's script id. An object inside a Z field is reached directly from the canvas.

#### Layers

- A **Layers** panel below the project tree lists the components of a menu, scene, or composite, front-most first. Drag the divider to resize it.
- Drag rows to change the drawing order, and to move components into and out of folders, frames, and Z fields. Moving a component into or out of a frame renames its script id when the destination already uses that id.
- Layer folders group components, can be nested, and draw as one block.
- **+ Folder** adds a folder. **Ctrl+G** groups the selection and **Ctrl+Shift+G** ungroups it.
- A folder can be renamed, moved, duplicated, and deleted with its contents.
- New and pasted components go into the current folder.
- The eye hides a layer in the editor, and **Alt**-click shows only that layer.
- The lock protects a layer from canvas clicks, moves, resizes, and deletion.
- Folders, hiding, and locking are saved with the canvas, can be undone, and leave the game unchanged.

#### Editing several components

- The inspector sets **X**, **Y**, **Width**, **Height**, and **Visible** for several components or a folder at once, and shows **Mixed** where values differ.
- **Align** lines components up on an edge or center line.
- **Distribute** spaces three or more components with equal gaps.
- **Group**, **Duplicate**, and **Delete** act on the whole selection.

#### Editor

- **Ctrl+Z** undoes and **Ctrl+Y** or **Ctrl+Shift+Z** redoes, with one history of 200 steps for the whole project.
- Canvases and schematics select several items with Shift-click, Ctrl-click, a selection box, or **Ctrl+A**, and move them together.
- Windows on the **Editor** tab can be selected and moved together.
- Components and schematic nodes can be cut, copied, pasted, duplicated, and deleted as a group, including from one canvas or schematic to another.
- A middle-button drag scrolls panels and lists.
- A sprite picture that an edit removes is kept in a `.peach-trash` folder in the project, so undo can restore it.

#### Documentation

- A new manual website covers the editor, assets, components, schematics, and Lua scripting, with screenshots.
- The Lua reference is organized by scripts, game, canvases, and components.
- The install steps in the README include `npx install-electron`.

### Changed

#### Component list

- The **Layers** panel replaces the list of components in the inspector.

#### Mouse controls

- A left drag on empty space draws a selection box. Move the view with a middle-button drag.
- **Ctrl** with the mouse wheel always zooms a canvas, including over a scrollable area. The wheel alone scrolls that area.

#### Appearance

- The editor uses the same dark glass style as schematic node titles, in the existing warm colors.
- Buttons have a stronger shine. Editor panels, menus, and the footer have a quieter one, so the project path stays readable.
- Background colors are darker, so the glass and borders stand out.
- The **Editor** tab uses the same quiet grid lines as a schematic.
- Peach draws its own title bar in place of the Windows frame, with **Minimize**, **Maximize**, and **Close**. Double-click it to maximize.
- **Close** highlights in half-transparent red.
- The toolbar, tab bar, and welcome panel are flat. The toolbar buttons keep the glass style.
- Buttons on the glass editor toolbars are flat and raised.
- The toolbar shows the project icon beside the project name, or a globe when the project has no icon.
- Windows on the **Editor** tab have the same glass title bar, with an X that closes the window.
- Window corners and the close X scale with the **Editor** tab's zoom.
- Inactive tabs look inset with a glass shine, so they still read as tabs.

#### Script field

- A menu, scene, composite, component, book page, condition, evaluate, or mixin uses one script or one schematic.
- The script field shows **No script**, the selected asset's name, **Script**, or **Schematic**.
- Clicking the field opens a menu for editing, choosing **Script** or **Schematic**, converting to a script, and removing or deleting.
- The **Script** and **Schematic** submenus create a new one. On menus, scenes, composites, and components they also select a shared asset.
- **New Script** on a menu writes `onLoad` and `onUpdate`. On a scene or composite, it also writes `onShow`.
- **Remove** takes a shared script or schematic out of the field and keeps the asset in the project. **Delete** deletes a local script or schematic.
- Replacing, removing, or deleting a script or schematic asks for confirmation first.
- A filled field looks inset, with a file icon on the left and a red X that removes or deletes after the same confirmation.

#### Projects

- Project files use format version 5, which adds schematics. Older projects still open.

### Fixed

- New components start with readable font sizes, such as 24 for a button and 18 for a text block or page viewer. Components you already have keep their sizes.
- An exported game opened straight from your computer plays sound. The export includes `audio.js` for this.
- An exported game keeps running when a page condition, evaluate, or mixin prints or changes a component.
- The selection outline of a component inside a frame follows the place the frame gives it.
- A component dragged into a grid frame from the component list takes an empty cell.
- **Edit tiles** paints tilemaps inside frames and Z fields. Clicking a painted tilemap or tile on the canvas selects it.
- Every component inside a grid frame has **Row** and **Column** fields in the inspector. The inspector also shows the read-only id of each dropdown and toggle group option.
- Script ids are checked within each frame, and separately across the canvas and its Z fields.
- The project tree shows folders named `out` and `dist`.
- Book pages keep the line breaks made with Shift+Enter.
- Page viewers inside scenes show their assigned pages.
- Saves store a table used in several places as separate copies, keep whole numbers and decimal numbers as they were, and restore audio players stored in `game.state`.
- `@property` values changed by a script stay changed when a modal closes or the player goes back to a menu. Changing the value in the editor updates the running script, including for components inside frames. A property typed `number` is accepted as `float`.
- Composite copies inside frames report their position and size in the frame, and have `setPosition` inside grid frames. A scene viewer's `viewWidth` and `viewHeight` follow changes to its size.
- The error shown when an image path is missing reads "An image path is required."

## 0.3.0

### Added

- Audio assets import WAV, OGG, and MP3. Scripts play a reusable player with `game.audio("theme")`, or a one-shot with `game.playSound`. Players expose sound, loop, volume, time, duration, playing, paused, play, pause, resume, stop, and fade. `game.volume`, `game.stopAudio()`, `game.pauseAudio()`, and `game.resumeAudio()` control the whole game. Music keeps going across menu changes until a script stops it. Export copies the audio files into `media/`.
- Sprite assets hold named animations. Each animation has its own frames, canvas size, origin, frames per second, and loop setting. Frames come from a single image or from a sprite sheet cut during import. A frame can name an event.
- A sprite component plays one animation on a menu, scene, composite, or frame. The inspector sets the sprite, starting animation, Play on open, and the two flips. The Game tab and the exported game animate it.
- Sprite scripts can set `sprite`, `animation`, `frame`, `flipX`, and `flipY`, and can call `start()`, `stop()`, and `resume()`. `playing` and `finished` can be read. Playback runs `onFrame`, `onFrameEvent`, `onLoop`, and `onFinish`. `new.sprite` adds a sprite for the visit. A save stores each sprite's animation, frame, playing state, and flip.
- The example game's player uses an animated sprite. Walking and standing switch the Walk and Idle animations, and a Step frame event plays a footstep on grass or stone.
- Text blocks show longer text, including newlines, and can scroll. Scroll to chooses Start or End.
- Vertical frames, horizontal frames, and grid frames place their children. A vertical or horizontal frame can scroll. A grid frame stores a row and a column on each child.
- The canvas Add menu is grouped into Graphics, Input, Layout, and Physics.
- Keyboard shortcuts cover the project tree, canvases, sprite frames, the editor workspace, tabs, and play.
- Tabs open in the order they were opened, and that order is remembered. A tab can be dragged to a new place. Closing a tab returns to the tab that was open before it.

### Changed

- The Game tab can start, stop, pause, and resume. Leaving the Game tab pauses a running game. Pause holds audio and sprites that were going.
- A page viewer loads a page with `viewer:load`. The call can take a `bookPage` value, or a book and a page.
- `game.slotInfo` returns the save time in the computer's local time.
- A name a script creates on a menu, component, composite, frame, or scene can be read and changed from another script. A `local` stays in the script that wrote it.
- Font size is a number of that canvas's pixels.
- Canvas outlines, handles, grids, guides, and the resize grip keep their size on screen at every zoom.
- Project files use format version 4, which adds sprites.

### Fixed

- Saves record persistent scenes.
- Inspector inputs keep their value when the field loses focus, and the focused field is easier to see.
- The canvas draws a component that sits outside the visible game region.
- Two Lua values that refer to the same object use the same Lua table.
- Placeholders are left out while the game is running, so a component can stay blank until a script sets its asset.
