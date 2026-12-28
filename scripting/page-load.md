# viewer:load

`viewer:load` shows a page of a [book](/assets/book) in a [page viewer](/components/page-viewer). Use it to move through a story, open a journal entry, or show dialogue.

## Signature

```lua
viewer:load(bookPage)
viewer:load(book, page)
```

| Argument | What to pass |
| --- | --- |
| `bookPage` | A table with `book` and `page`, such as the value of a **Book+Page** [page data](/scripting/book-page#read-page-data) field or a `bookPage` [script property](/scripting/properties). |
| `book` | The [path](/scripting/paths) of the book, such as `"Books/Journal"`. |
| `page` | The chapter and page names with a `/` between them, such as `"Chapter 1/Page 1"`. Names must match exactly. |

It returns nothing. Call it with a colon.

## What loading does

The viewer shows the page, with its text fields and dropdowns reset. The page's [script](/scripting/book-page#page-scripts) runs its `onLoad`, and [progressive text](/components/page-viewer) starts again. Loading the page that is already showing does all of this too.

The book and page stay changed until the menu is opened again. You can also set the viewer's `book` and `page` properties, described on [Page viewer](/components/page-viewer#lua).

## Errors

`load` raises an error when an argument is missing or when no book or page exists with that name. The viewer keeps its current page. An empty **Book+Page** value is `""`, so check for it before you load.

## Example

This script turns to the page named by the current page's `Next` field. Put it in a button's script, and give the page viewer on the same menu the script id `story`. The book needs a **Book+Page** page data field named `Next`.

```lua
function onInteract()
  local nextPage = parent.story:get("Next")
  if nextPage ~= "" then
    parent.story:load(nextPage)
  end
end
```

This script opens a fixed page when the menu opens. Put it in the menu's script. It expects a book at `Books/Journal` with a chapter `Chapter 1` and a page `Page 1`.

```lua
function onLoad()
  self.story:load("Books/Journal", "Chapter 1/Page 1")
end
```

## Related

- [Book and page](/scripting/book-page)
- [Page viewer](/components/page-viewer)
