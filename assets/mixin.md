# Mixin

A mixin is a reusable piece of text for [book](/assets/book) pages that is worked out while the game runs. You write it once as a short script, insert it on as many pages as you like, and fill in its blanks differently each time. Use a mixin for wording that depends on the game, such as a greeting with the player's name, or a line of dialogue you want to format the same way everywhere.

## How it works

A mixin has two parts:

- **Inputs** are the blanks. Each one becomes a box on the page where you type.
- **`value()`** is a function that builds the text. It can use what you typed in the inputs and anything the game knows.

When the page appears in the game, Peach runs `value()` and puts the returned text where you inserted the mixin.

## Example: a greeting

This mixin greets the player by name. The opening words are a blank, so each page can greet differently.

### 1. Create the mixin

Right-click a folder in the [project tree](/editor/project-tree) and choose **New mixin**. Name it `Greeting`. Its script opens in a new tab.

### 2. Write the script

Replace the text in the script with this. The first line declares an input named `greeting`.

```lua
---@input greeting
function value()
  local name = game.state.playerName or "stranger"
  return greeting .. ", " .. name .. "."
end
```

### 3. Insert it on a page

1. Open a [book](/assets/book) and click a page.
2. Click in the text where the greeting belongs.
3. Click **Mixin** in the page toolbar and choose `Greeting`.

The page shows a tag with the mixin's name and one box labeled `greeting`. Type `Welcome home` in the box.

### 4. Run the game

With a [page viewer](/components/page-viewer) showing that page, the player reads:

> Welcome home, stranger.

Once a script has set `game.state.playerName` to `"Ada"` before the page is shown, the same insert reads:

> Welcome home, Ada.

Insert the mixin on another page and type `Good night` to get "Good night, Ada." there.

## Inputs

Declare each input on its own line at the top of the script, before any code:

```lua
---@input speaker
---@input line
function value()
  if speaker == "" then
    return line
  end
  return speaker .. ": " .. line
end
```

- An input name uses letters, numbers, and underscores, and starts with a letter or underscore.
- Inside `value()`, each input is a variable that holds the typed text. An empty box gives `""`.
- Each insert stores its own text.
- Renaming an input in the script empties the matching box on pages that used the old name.

## What value() can return

A string appears as written. A number or `true`/`false` is turned into text. Returning nothing shows nothing. The text is plain, without bold, color, or other formatting.

Inside `value()`, `self` is the [page viewer](/components/page-viewer) showing the page, and you can use `game` and the functions of [global scripts](/assets/script#global-scripts).

`value()` can run several times while a page is on screen, for example after the player types in a field. Use it to build text, and change the game's data from a button or a [page script](/assets/book#page-scripts).

If the script has an error, the error appears in the game console under the mixin's name.

## Settings

Open the mixin to see these in the inspector.

| Setting | What it does | Default |
| --- | --- | --- |
| **Shape** | **Inline** puts the text in the middle of a sentence, and line breaks in the result become spaces. **Paragraph** puts the text on a line of its own, lined up like the paragraph around it, and keeps its line breaks. | **Inline** |
| Script field | The mixin's [script](/assets/script) or [schematic](/assets/schematic). It belongs to this mixin. | A short script with an empty `value()` |

Inputs are declared in a script, so write a script when your mixin needs blanks.

## Work with inserts

- Double-click the mixin's name on a page, or select it and click **Edit script**, to open the mixin. A change applies to every page that uses it.
- Select an insert and click **Remove** to take it off the page.
- Renaming or moving the mixin asset keeps your inserts working.
- The editor shows the mixin's name on the page. Run the game to see the text.

## Organize the Mixin menu

The **Mixin** menu in the page editor lists every mixin in the project. If you keep mixins in a top-level folder named `Mixins`, its subfolders become submenus. Mixins kept elsewhere are listed directly in the menu.

## Related

- [Book](/assets/book)
- [Page viewer](/components/page-viewer)
- [Book and page in Lua](/scripting/book-page)
