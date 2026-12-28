# Book

A book holds the written parts of your game, such as story scenes, dialogue, letters, or a journal. You write pages in an editor that works like a simple word processor, and the game shows one page at a time in a [page viewer](/components/page-viewer).

A book is organized into **chapters**, and each chapter holds **pages**. A page can contain formatted text, pictures, text that changes with the game, and fields the player fills in.

## Create one

Right-click a folder in the [project tree](/editor/project-tree) and choose **New book**. It opens in its own tab with one chapter named `Chapter` and one page named `Page`.

The chapters and pages are listed on the left. Click a page to edit it.

![The Intro book tab with its pages on the left, the text of the selected page in the middle under the formatting toolbar, and that page's data fields on the right](/images/book-editor.png)

## Chapters and pages

- Right-click a chapter to choose **New chapter**, **New page**, **Rename**, or **Delete**.
- Right-click a page to choose **Rename**, **Duplicate**, or **Delete**. **Duplicate** places a copy right after the page, with its content, page data, and script or schematic. The copy also gets the scripts and schematics of the page's conditions and evaluates.
- Right-click the empty space in the list to choose **New chapter**.

Deleting a chapter or page asks you to confirm. You can bring it back with [undo](/editor/window#undo-and-redo).

Chapter names must differ from each other, and so must page names within a chapter. A name cannot be blank or contain `/`. A book keeps at least one chapter, and a chapter keeps at least one page.

Scripts name a page by its chapter and page, such as `"Intro/Welcome"`.

## Write a page

Type in the page area. Press Enter to start a new paragraph. Press Shift+Enter to start a new line within the same paragraph. The saved page keeps these line breaks, and the game shows them. The toolbar above the page formats the words you select:

| Control | What it does |
| --- | --- |
| **B**, **I**, **U**, **S** | Bold, italic, underline, and strikethrough. Ctrl+B, Ctrl+I, and Ctrl+U also work. |
| **Font**, **Size**, **Color** | The typeface, text size, and text color. |
| **Align start**, **Align center**, **Align end** | Lines the paragraph up on the left, center, or right. |

## Inserts

An insert is something other than plain text placed on a page. Click in the text, then click a toolbar button. Click an insert to change its settings in the panel on the right.

| Button | Adds |
| --- | --- |
| **Image** | A picture. |
| **Condition** | A block that is shown only when a script allows it. |
| **Evaluate** | Text that a script works out, written for this one spot. |
| **Mixin** | Text that a reusable script works out. |
| **Text field** | A box the player types in. |
| **Dropdown** | A list the player chooses from. |

### Image

Choose the picture in the **Image** field. **Height** is measured in lines of text, from 0.5 to 40, and starts at 8. The width follows the picture's proportions.

### Condition

A condition is a block with its own paragraphs, added below the current paragraph. Write the optional text inside it. To give it a rule, click **Edit script** at the top of the block. The block appears in the game only when `visible()` returns `true`.

This condition script shows the block once the player has the key:

```lua
function visible()
  return game.state.hasKey == true
end
```

A new condition returns `true`, so its text shows until you change the script. A condition cannot go inside another condition.

### Evaluate

An evaluate is replaced by the text its `value()` function returns. Select it, click the script field in the panel on the right, and choose **Edit Script** to write the function. This one shows the player's coins:

```lua
function value()
  return "You have " .. (game.state.coins or 0) .. " coins."
end
```

### Mixin

Choose a [mixin](/assets/mixin) from the menu, then fill in its boxes. Use a mixin when several pages need the same kind of generated text.

### Text field and Dropdown

These let the player answer on the page.

| Setting | What it does | Default |
| --- | --- | --- |
| **Key** | The name scripts use to read the answer. Give each field on a page its own key. | `text` or `choice` |
| **Placeholder** | Text field only. A hint shown while the box is empty. | Empty |
| **Options** | Dropdown only. One choice per line. | `Yes` and `No` |

A script reads an answer through the page viewer with `getInput`. A text field starts empty, and a dropdown starts on its first option. Both reset when a page is loaded again. See [Style](/editor/style) to change how they look.

## Page scripts

The script field at the end of the toolbar gives the page its own [script](/assets/script) or [schematic](/assets/schematic). Its `onLoad()` function runs each time the page is shown. Inside it, `parent` is the page viewer.

This page script records that the player has reached the page:

```lua
function onLoad()
  game.state.reachedRoad = true
end
```

Scripts read books and cannot change them. Keep the player's progress in `game.state` or a [collection](/assets/collection).

## Page data

Page data is extra information stored with each page, such as which page comes next or which music to play. You define the fields once for the whole book, and every page gets its own values.

1. Click **Edit page data** at the top of the book tab.
2. Click **Add field**, then give it a name, a type, and a **Default**.
3. Click **Done**.
4. Select a page and fill in its values under **Page data** on the right.

A field can be **Text**, **True / false**, an asset of one kind (such as **Image** or **Audio**), or **Book+Page**, which points to a page in any book. Changing a field's type converts its values, and removing a field deletes its values on every page.

A script reads a value with `viewer:get("Field name")`. An asset field gives the asset's path, such as `"Audio/Theme"`. A **Book+Page** field gives a value that `viewer:load` accepts. An unset asset or page field gives `""`.

If you rename or move an asset that a page data field points to, choose it again in that field.

## Show a book in your game

1. Open a [menu](/assets/menu).
2. Right-click the canvas and choose **Add**, then **Layout**, then **Page viewer**.
3. In the inspector, choose your book in **Book** and the first page in **Page**.
4. Give the viewer a [script id](/components/#shared-fields), such as `story`.

A script changes the page with `viewer:load`, giving the book's path and the page:

```lua
game.currentMenu.story:load("Books/Story", "Intro/Welcome")
```

## Example: a two-page story

This example makes a story with a **Continue** button that follows the page data.

1. Create a book named `Story` in a folder named `Books`.
2. Rename the chapter to `Intro` and the page to `Welcome`. Add a second page named `Road`, and write some text on both.
3. Click **Edit page data** and add a field named `Next` with the type **Book+Page**.
4. Select `Welcome`. Under **Page data**, set `Next` to the `Story` book and the page `Intro/Road`.
5. On a menu, add a page viewer with the script id `story`. Set its **Book** to `Story` and its **Page** to `Intro/Welcome`.
6. Add a button to the menu, set its text to `Continue`, and give it this local script:

```lua
function onInteract()
  local nextPage = game.currentMenu.story:get("Next")
  if nextPage ~= "" then
    game.currentMenu.story:load(nextPage)
  end
end
```

Run the game. The viewer shows the first page, and **Continue** turns to the second. To make the story longer, add pages and set each one's `Next`. The same button keeps working.

## Related

- [Page viewer](/components/page-viewer)
- [Mixin](/assets/mixin)
- [Book and page in Lua](/scripting/book-page)
- [viewer:load](/scripting/page-load)
