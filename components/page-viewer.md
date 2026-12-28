# Page viewer

A page viewer shows one page of a [book](/assets/book) on a canvas. Use it for dialogue, journals, instructions, and other writing that you keep in a book.

## Add it to a canvas

Right-click the canvas and choose **Add** > **Layout** > **Page viewer**. Then choose a **Book** and a **Page** in the inspector. A new page viewer has font size 18.

You can add a page viewer to a menu, a [scene](/assets/scene), or a [composite](/assets/composite). When the game shows that canvas, the viewer displays the page you chose.

## Inspector fields

A page viewer has the [shared fields](/components/) and these:

| Field | What it does |
| --- | --- |
| **Panel** | An optional [panel](/assets/panel) drawn behind the page. |
| **Input style** | Opens the CSS for text fields and dropdowns on pages shown in this viewer. It adds to the game's [input style](/editor/style). |
| **Book** | The book to read from. Choosing another book clears **Page**. |
| **Page** | The page shown at the start, listed as `Chapter/Page`. |
| **Progressive text** | Reveals the page a few characters at a time. Off by default. |
| **Scrollable** | Lets the player scroll a page that is longer than the viewer. On by default. |
| **Scroll to** | **Start** (the default) opens a page at the top. **End** opens it at the bottom, and keeps a player who is at the bottom there as more text appears. |
| **Characters / second** | The speed of progressive text, from 1 to 1000. It starts at 40. |
| **Font**, **Font size**, **Text color** | The look of plain page text. Text that has its own size in the book scales with **Font size**, where size 18 in the book equals the viewer's size. |

## Lua

A page viewer has the [shared Lua properties](/components/) and these:

| Name | What it is |
| --- | --- |
| `book` | The path of the book, such as `"Books/Journal"`. |
| `page` | The page, written `"Chapter/Page"`. Setting `book` or `page` shows the new page. |
| `panel` | The path of the panel. |
| `progressive` | `true` reveals the page gradually. Setting `true` starts again from the first character. Setting `false` shows the whole page. |
| `rate` | Characters per second. It must be above 0. |
| `finished` | `true` when the whole page is showing. Read only. |
| `scrollable` | Whether the player can scroll the page. |
| `scrollTo` | `"start"` or `"end"`. |

Setting `enabled` to `false` disables the fields on the page and stops the player from scrolling it.

Call these methods with a colon, as in `viewer:finish()`.

| Method | What it does |
| --- | --- |
| `load(book, page)` | Shows a page, given the book's path and `"Chapter/Page"`. See [viewer:load](/scripting/page-load). |
| `load(bookPage)` | Shows the page named by a book and page value, a table with `book` and `page`. |
| `get(field)` | Returns a page data field of the page being shown. |
| `getInput(key)` | Returns the current text of the page's text field or dropdown with that key. |
| `start()` | Turns progressive text on and begins at the first character. |
| `stop()` | Pauses progressive text. |
| `resume()` | Continues after `stop()`. |
| `finish()` | Shows the rest of the page at once. |

`get` and `getInput` raise an error when no page is showing or the name does not exist.

## Events

`onChange()` runs when the player edits a text field or dropdown on the page.

A page can also have a script of its own, whose `onLoad` runs when the page is shown. See [Book and page](/scripting/book-page).

## Example

This script shows the rest of a page when the player clicks a button. Put it in the button's script, and give the page viewer on the same canvas the script id `reader`.

```lua
function onInteract()
  parent.reader:finish()
end
```

This script shows a particular page when the menu opens. Put it in the menu's script. It expects a book at `Books/Journal` with a chapter named `Chapter 1` and a page named `Page 1`.

```lua
function onLoad()
  self.reader:load("Books/Journal", "Chapter 1/Page 1")
end
```

## Related

- [Book](/assets/book)
- [Book and page](/scripting/book-page)
- [viewer:load](/scripting/page-load)
- [Style](/editor/style)
