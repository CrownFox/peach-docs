# Book and page

Scripts work with a [book](/assets/book) through the [page viewer](/components/page-viewer) that shows it. This page covers reading a page's data and the player's answers, and the scripts that belong to pages. To change the page, see [viewer:load](/scripting/page-load).

Scripts can read books and cannot change them. Keep the player's progress in [`game.state`](/scripting/game#game-state) or a [collection](/scripting/collection).

## Read page data

`viewer:get(field)` returns a [page data](/assets/book#page-data) field of the page that is showing.

| Field type | Value returned |
| --- | --- |
| **Text** | A string. |
| **True / false** | `true` or `false`. |
| An asset, such as **Image** | The asset's [path](/scripting/paths), or `""` when unset. |
| **Book+Page** | A table with `book` and `page`, or `""` when unset. Pass the table to `viewer:load`. |

A page without its own value gives the field's default.

## Read the player's answers

`viewer:getInput(key)` returns the text of the text field or dropdown with that **Key** on the page. A text field starts as `""`. A dropdown starts on its first option, and its value is the option's text. When the player edits a field, the viewer's script receives [`onChange`](/scripting/events).

`get` and `getInput` raise an error when no page is showing or the name does not exist. Call them with a colon.

## Page scripts

A page can have its own script or schematic, set with the script field in the page toolbar. It runs its `onLoad` each time the page is shown, including when the player returns to the menu with **Back**. A page script that is not empty must define `onLoad`.

In a page script, `parent` is the page viewer. There is no `self`. Reach the menu through `game.currentMenu`.

A page script can add functions to the viewer for other scripts to call. Showing another page removes them.

This page script saves the player's answer when the menu asks for it. It expects a dropdown with the key `choice` on the page.

```lua
function onLoad()
  function parent:submit()
    game.state.choice = parent:getInput("choice")
  end
end
```

This script calls that function. Put it in the script of a button on the same menu, and give the page viewer the script id `story`.

```lua
function onInteract()
  game.currentMenu.story:submit()
  print(game.state.choice)
end
```

A function added this way cannot use the name of a built-in viewer property or method, such as `load`, `get`, `page`, or `finish`.

## Conditions, evaluates, and mixins

A page can change its own text while the game runs:

- A **condition** shows its block only when its `visible()` function returns `true`.
- An **evaluate** is replaced by what its `value()` function returns: a string, a number, or a Boolean.
- A [**mixin**](/assets/mixin) is a reusable `value()` with its own blanks.

In these scripts, `self` is the page viewer, and `game` and the functions of [global scripts](/scripting/scripts#global-scripts) are available. Each run starts fresh, so keep values in `game.state`.

Peach runs them again whenever it redraws the page, which can happen many times. Use them only to read values and return a result, and make changes from a page script or a button. The editor's preview does not run them; start the game to see them.

This condition shows its block to a player who has the key:

```lua
function visible()
  return game.state.hasKey == true
end
```

This evaluate writes the player's coins:

```lua
function value()
  return "You have " .. (game.state.coins or 0) .. " coins."
end
```

## Related

- [viewer:load](/scripting/page-load)
- [Page viewer](/components/page-viewer)
- [Book](/assets/book)
- [Mixin](/assets/mixin)
