# Glossary

This page explains the words used in the editor and in this manual. Use it to look up a term, then follow the link in its definition to read more.

## How asset, canvas, component, and file fit together

Your project is a folder. Apart from folders, everything you create in the [project tree](/editor/project-tree) is an **asset**, and each asset is saved in the project folder as a file.

There are two broad groups of assets:

| Group | What it holds | Assets in the group |
| --- | --- | --- |
| **Canvas** | A screen or part of a screen that you lay out | Menu, scene, composite |
| **File asset** | Something a canvas, component, or script uses | Image, audio, button, panel, tileset, sprite, script, schematic, mixin, collection, book |

A **component** is one item placed on a canvas, such as a button or a line of text. It is saved as part of its canvas. Many components get their artwork or content from a file asset. For example, a button component on a menu gets its pictures from a button asset, and the button asset gets them from image assets.

The words button, image, panel, and sprite each name both a component and an asset. On its own, the word means the component. The asset is called the button asset, image asset, panel asset, or sprite asset.

## Terms

### Animation

A named list of frames inside a [sprite asset](/assets/sprite), such as Idle or Walk. Each animation has its own canvas size, origin, speed, and loop setting. The **default animation** is the one a sprite component plays unless you choose a different **Starting animation**.

### Animation canvas

The pixel area that all the frames of one [animation](#animation) are drawn in. It starts at the size of the first imported frame. See [Animation settings](/assets/sprite#animation-settings).

### Animation frame

One picture in an animation's timeline. In a script, the `frame` of a [sprite component](/components/sprite) is the number of the animation frame on screen, starting at 1.

### Asset

One item in the project tree other than a folder, such as a menu, an image, or a script. Each asset has a name and a [path](#path). See [Project tree](/editor/project-tree).

### Audio asset

A sound you have imported in WAV, OGG, or MP3 format. Scripts play it. See [Audio](/assets/audio).

### Book

An asset that holds pages of writing, grouped into chapters. A page viewer shows one page at a time, and scripts can read a book but cannot change it. See [Book](/assets/book).

### Button

A component the player clicks. It can show text, and it gets its pictures from a button asset. See [Button](/components/button).

### Button asset

The look of a button: its default, pressed, and disabled pictures. Several buttons can share one button asset. See [Button asset](/assets/button).

### Canvas

The area where you lay out components. A menu, a scene, and a composite each have one, with its own size, grid, components, and script. A sprite animation also has a canvas, which is the area its frames are drawn in. See [Canvas](/editor/canvas).

### Canvas size

The width and height of a menu, scene, or composite, in pixels. Scripts can read the size of a menu or scene and cannot change it. For a composite, `self.width` and `self.height` give the size of the placed copy. See [Change the canvas size](/editor/canvas#change-the-canvas-size).

### Cell

One rectangle in a grid. A [tileset](/assets/tileset) cuts a picture into cells, a [sprite sheet](/assets/sprite#import-pictures) is divided into cells during import, a [tilemap](/components/tilemap) is painted cell by cell, and a [grid frame](/components/grid-frame) places one component in each cell.

### Chapter

A named group of pages in a book. See [Chapters and pages](/assets/book#chapters-and-pages).

### Collection

A table of game data, such as items or characters. Each row is an entry, every entry has the same fields, and one field, the **master key**, identifies each entry. See [Collection](/assets/collection).

### Collider

An area that scripts test for overlaps, such as a wall or a hazard. It is a box or an oval, and it carries **tags**, which are words that scripts search by. You see its outline in the editor, and the player does not see it. See [Collider](/components/collider).

### Color

A tint laid over a component, written like `#ff8800` in scripts. White leaves the component unchanged. The color of a component's words is a separate field, **Text color**. See [Shared fields](/components/#shared-fields).

### Component

One item placed on a canvas. Each has a name, a script id, a color, and a visible setting, and most have a position and size. See [Components](/components/).

### Composite

A group of components that you build once and place as many times as you like, such as a health bar. It is an asset with its own canvas and script. See [Composite](/assets/composite).

### Composite slot

The component that places one copy of a composite on a menu, a scene, or another composite. It is also called a slot. See [Composite slot](/components/composite-slot).

### Copy

One placed composite while the game is running. Each copy keeps its own position, variables, and property values, and runs the composite's script separately. See [Composite copy](/scripting/composite).

### Dropdown

A component that lets the player pick one option from a list. See [Dropdown](/components/dropdown).

### Editor tab

The tab where images, audio, buttons, panels, and tilesets open as windows, along with **Properties** and **Input style**. See [Workspace](/editor/workspace).

### Enabled

Whether the player can use a component. It is on by default. A disabled button, image, or sprite ignores clicks, and a disabled input cannot be edited. Disabling a composite, frame, or Z field also disables the clicks and colliders inside it. See [Shared fields](/components/#shared-fields).

### Entry menu

The menu the game starts on. You choose it with **Set as entry point**. See [Choose the entry menu](/assets/menu#choose-the-entry-menu).

### Evaluate

Text on a book page that a script works out. The script's `value()` function returns the text that appears. See [Evaluate](/assets/book#evaluate).

### File asset

Any asset other than a menu, scene, or composite: an image, audio, button, panel, tileset, sprite, script, schematic, mixin, collection, or book. See [Files on disk](/editor/project-tree#files-on-disk) for how assets are saved.

### Folder

A folder in the project tree. It organizes assets, and its name is part of their paths. See [Project tree](/editor/project-tree). The folders in the Layers panel are [layer folders](#layer-folder).

### Frame

A component that arranges the components inside it and can scroll. A [vertical frame](/components/vertical-frame) arranges them from top to bottom, a [horizontal frame](/components/horizontal-frame) from left to right, and a [grid frame](/components/grid-frame) in rows and columns. A picture in a sprite animation is called an [animation frame](#animation-frame).

### Frame event

A name you give to an animation frame, such as `step`. When the animation reaches that frame, the sprite's `onFrameEvent` receives the name. See [Frame events](/assets/sprite#frame-events).

### Function

A named piece of a script that can be run when needed. A function written without `local` can also be called from other scripts through the object that owns it, as in `game.currentMenu.addScore(10)`. See [Use another object's variables and functions](/scripting/names#use-another-object-s-variables-and-functions).

### Game

The running game, which scripts reach as `game`. It opens menus, plays sound, saves progress, and holds `game.state`, a table of values that lasts until the game is stopped or restarted, or a save slot is loaded. See [game](/scripting/game).

### Game tab

The tab where you play your game inside the editor. See [Game tab](/editor/game).

### getMousePosition

A call that returns the pointer's position as `x` and `y`, or `nil` when the pointer is outside the game. `game.getMousePosition()` measures in the pixels of the menu on top. A menu, scene, or composite measures in its own pixels with `self:getMousePosition()`. See [Pointer](/scripting/game#pointer).

### Global schematic

A schematic asset with **Global** checked. It runs when the game starts, like a [global script](#global-script). See [Global scripts](/scripting/scripts#global-scripts).

### Global script

A script asset with **Global** checked. It runs when the game starts, before the entry menu, and every script can use its functions. See [Global scripts](/assets/script#global-scripts).

### Grid frame

A frame that places each component in a row and column. See [Grid frame](/components/grid-frame).

### Id

A code that the editor creates to identify something. Asset fields in the editor use it, so they stay connected when you rename or move an asset. Scripts name assets by [path](#path). The options of a [dropdown](/components/dropdown) or [toggle group](/components/toggle-group) also have ids, and scripts use those to tell which option is selected.

### Image

A component that shows a picture from an image asset, either stretched or tiled. It can be clicked. See [Image](/components/image).

### Image asset

A picture you have imported in PNG, JPEG, WebP, or GIF format. Button, panel, and tileset assets are built from image assets. See [Image asset](/assets/image).

### Input

A component the player types in or changes: text, text area, toggle, toggle group, slider, or dropdown. Book pages can also hold text fields and dropdowns. See [Kinds of components](/components/#kinds-of-components).

### Input style

The CSS that sets how text fields and dropdowns on book pages look. See [Style](/editor/style).

### Inspector

The panel on the right of the editor window. It shows information and settings for the active tab, such as the fields of the selected component. See [The inspector](/editor/window#the-inspector).

### Label

A component that shows a short piece of text the player reads. See [Label](/components/label).

### Layer

One row in the [Layers panel](#layers-panel): a component or a [layer folder](#layer-folder). Layers higher in the list draw in front. See [Layers](/editor/layers).

### Layer folder

A folder in the Layers panel that keeps components together on a canvas, so that you can move, hide, lock, duplicate, or delete them as one. It is used in the editor, and the game draws its components in their list order. See [Organize with folders](/editor/layers#organize-with-folders).

### Layers panel

The panel below the project tree on a menu, scene, or composite tab. It lists the canvas's components in drawing order. See [Layers](/editor/layers).

### Local schematic

A schematic that belongs to one menu, scene, composite, component, or other owner. See [Schematic](/assets/schematic#create-one).

### Local script

A script that belongs to one menu, scene, composite, component, or other owner. See [Shared and local scripts](/assets/script#shared-and-local-scripts).

### Menu

One screen of your game, such as a title screen or an inventory. See [Menu](/assets/menu).

### Meter

A component that shows a filled bar, such as health. The player cannot drag it. See [Meter](/components/meter).

### Mixin

Reusable text for book pages that is worked out while the game runs. You insert it on a page and fill in its blanks. See [Mixin](/assets/mixin).

### Modal

A menu opened on top of the current one, such as a confirmation box. The menu behind it pauses until the modal closes. See [Modals](/scripting/game#modals).

### Name

The label you see in the editor. An asset's name appears in the project tree. A component's name appears in the [Layers panel](#layers-panel), and scripts read it as `self.name`. A name can contain spaces. Scripts reach a component by its [script id](#script-id). See [Shared fields](/components/#shared-fields).

### onChange

The event that runs when the player changes the value of an input or of a field on a page viewer. See [Events](/scripting/events).

### onInteract

The event that runs when a button, image, or sprite is clicked. A script can run it with `click()`. See [Events](/scripting/events).

### onLoad

The event that runs when a menu, scene, composite, or component is set up, usually as its menu opens. Components inside a composite or frame run it before the composite or frame does. A book page's `onLoad` runs each time the page is shown. See [Events](/scripting/events#when-a-menu-opens).

### onMouseDown

The event that runs when the mouse button is pressed over something. See [Clicks and the pointer](/scripting/events#clicks-and-the-pointer).

### onMouseEnter

The event that runs when the pointer moves onto something. See [Clicks and the pointer](/scripting/events#clicks-and-the-pointer).

### onMouseLeave

The event that runs when the pointer moves off something. See [Clicks and the pointer](/scripting/events#clicks-and-the-pointer).

### onMouseUp

The event that runs when the mouse button is released over something. See [Clicks and the pointer](/scripting/events#clicks-and-the-pointer).

### onShow

The event that runs when a scene or composite is first shown during a visit, after `onLoad`. Menus do not have it. See [Events](/scripting/events).

### onUpdate

The event that runs every frame on a menu, scene, or composite while the game is running it. It receives `dt`, the time since the last frame in seconds. See [While the game runs](/scripting/events#while-the-game-runs).

### Origin

The point of a composite or sprite animation that **X** and **Y** place on the canvas. `0, 0` is the top left corner. See [Composite settings](/assets/composite#settings) and [Animation settings](/assets/sprite#animation-settings).

### Page

One sheet of writing in a book, inside a chapter. Scripts name it as `"Chapter/Page"`. See [Chapters and pages](/assets/book#chapters-and-pages).

### Page data

Extra values stored with every page of a book, such as the next page or the music to play. You define the fields once for the whole book. See [Page data](/assets/book#page-data).

### Page viewer

A component that shows one page of a book. See [Page viewer](/components/page-viewer).

### Panel

A component that draws a panel asset, usually as a box behind other things. Several other components can also use a panel asset as their background. See [Panel](/components/panel).

### Panel asset

A picture divided into nine parts, so that it can be resized while its corners keep their size. See [Panel asset](/assets/panel).

### parent

The name a script uses for whatever holds its object: a menu, scene, composite, or frame. In a page script it is the page viewer. The scripts of menus and scenes have no parent. See [Built-in names](/scripting/names#built-in-names).

### Path

The text a script uses to name an asset: its folders and name, without the file ending, such as `"rooms/Main Menu"`. See [Paths](/scripting/paths).

### Persistent

A scene setting that keeps the scene's state when the player changes menus. Save slots include that state, and restarting the game starts the scene over. See [Keep the scene's state](/assets/scene#keep-the-scene-s-state).

### Piece

A component inside a composite. See [Composite](/assets/composite).

### Play session

One run of the game, from **Start** or **Restart** until you stop or restart it. See [Game tab](/editor/game).

### Project

The folder that holds one game. Its file `project.json` stores the title, author, icon, entry menu, and other game-wide settings. See [Create or open a project](/editor/window#create-or-open-a-project).

### Project root

The project folder itself. The project tree shows what is inside it, and asset paths start from it. See [Project tree](/editor/project-tree).

### Project tree

The pane on the left, labeled **Project**, that lists your folders and assets. See [Project tree](/editor/project-tree).

### Property

A setting that a component's or composite's script adds to the inspector with a `---@property` line. Each placed copy can have its own value. See [Properties](/scripting/properties).

### Scene

A canvas for a game world, such as a map. A scene viewer shows it on screen. A scene cannot contain a scene viewer. See [Scene](/assets/scene).

### Scene viewer

A component that shows part of a scene, like a camera. Its width and height set its size on screen, and **View X**, **View Y**, and **Scale** choose what part of the scene it shows. See [Scene viewer](/components/scene-viewer).

### Schematic

Behavior that you build by connecting nodes in a graph. Peach turns it into Lua when the game runs, and it can be used wherever a script can. **Convert to Script** replaces it with that Lua. See [Turn a schematic into a script](/schematics/#turn-a-schematic-into-a-script).

### Schematic asset

A schematic saved as its own asset, so that several things can share it. See [Schematic](/assets/schematic).

### Script

Lua code that makes your game react and change while it runs. A menu, scene, composite, or component can have one script or one schematic. See [Scripts](/scripting/scripts).

### Script asset

A script saved as its own asset, so that several things can share it. Each one that uses it runs its own copy. See [Script](/assets/script).

### Script field

The control that gives something its script or schematic. It reads **No script** while empty. See [Give something a script](/scripting/scripts#give-something-a-script).

### Script id

The name scripts use to reach a component, as in `game.currentMenu.play`. It uses letters, numbers, and underscores, and cannot start with a number. `new` and `parent` are reserved. Each id must be different from the others on the canvas and in its Z fields, or from the others inside the same frame. Different frames can reuse an id. Moving a component into or out of a frame renames its id if that id is already used there. See [Script ids](/scripting/names#script-ids).

### Slider

A component that lets the player set a number by dragging. See [Slider](/components/slider).

### Slot

Another word for a [composite slot](#composite-slot).

### Sprite

An animated picture, such as a walking character. A [sprite asset](#sprite-asset) holds the animations, and a [sprite component](#sprite-component) plays them.

### Sprite asset

An asset that holds a set of animations and the pictures they use. See [Sprite asset](/assets/sprite).

### Sprite component

A component that plays an animation from a sprite asset. Its **X** and **Y** place the animation's origin. It can be clicked. See [Sprite component](/components/sprite).

### Sprite sheet

One picture that holds many frames in a grid of equal cells. It is cut into frames during import. See [Import pictures](/assets/sprite#import-pictures).

### Text

A component with one line that the player can type into. See [Text](/components/text).

### Text area

A component with several lines that the player can type into. See [Text area](/components/text-area).

### Text block

A component that shows a longer passage of text and can scroll. The player cannot edit it. See [Text block](/components/text-block).

### Tile

A component that shows one cell, or one merged piece, of a tileset. See [Tile](/components/tile).

### Tilemap

A component that is a grid you paint with tiles, such as a floor or a map. Resizing it changes the number of cells. See [Tilemap](/components/tilemap).

### Tileset

An asset that cuts one picture into equal tiles. See [Tileset](/assets/tileset).

### Toggle

A component that is either on or off. See [Toggle](/components/toggle).

### Toggle group

A component with a list of options that the player can tick. It allows one selection or any number. See [Toggle group](/components/toggle-group).

### Type

What kind of thing an object is, such as `"menu"` or `"button"`. Scripts can read `type` and cannot change it. See [Shared Lua properties](/components/#shared-lua-properties).

### Visible

Whether a component is drawn and can be clicked. Hiding a composite, frame, or Z field also hides what is inside. Colliders still collide while hidden. See [Shared fields](/components/#shared-fields).

### Visit

One stay on a menu, from the time it opens. Changes that scripts and the player make belong to that visit. **Back** and **Forward** return to it, and opening the menu again starts a new one. See [Visits](/scripting/visits).

### Working copy

The copy of a collection that `game.loadCollection` gives a script. Changes to it happen in the running game only. Each call returns a separate copy, so keep one in `game.state` to share it. See [game.loadCollection](/scripting/load-collection).

### Z

A number on a component inside a Z field that sets its drawing order. Higher numbers draw in front. See [Drawing order](/components/z-field#drawing-order).

### Z field

A group of components whose drawing order is set by each one's [Z](#z) number. It has no position or size of its own, and it cannot hold another Z field. See [Z field](/components/z-field).
