# Scripts

A script is [Lua](https://www.lua.org/manual/5.3/) code that makes your game react and change while it runs. A [menu](/assets/menu), [scene](/assets/scene), [composite](/assets/composite), or [component](/components/) can each have one script, or one [schematic](/assets/schematic) in its place. This page explains how to give something a script, when the code runs, and how scripts share functions and values.

## Give something a script

Select the item and click its script field in the inspector. The field reads **No script** while it is empty. Choose **Script**, and then one of these:

- **New Script** writes a local script, which belongs to that one item.
- **Select Script** uses a [script asset](/assets/script), which many items can share.

Each item that uses the same script asset runs its own copy, with its own variables.

The pages of a [book](/assets/book) can also have scripts. See [Book and page](/scripting/book-page).

## Events

An event is a function with a special name that the game calls when something happens. For example, a button's `onInteract` runs when the player clicks it.

This script counts clicks and shows the count on the button. Put it in a button's script.

```lua
clicks = 0

function onInteract()
  clicks = clicks + 1
  self.text = "Clicked " .. clicks .. " times"
end
```

[Events](/scripting/events) lists every event. Write an event as a normal or global function: the game does not call a `local function`.

## When code runs

Code outside any function runs first, when the menu that holds the item opens. The events run after that. Opening the menu again with `game.openMenu` runs the script again from the start. [Visits](/scripting/visits) explains what is kept and what starts over.

An error stops the function that raised it, and the game keeps running. The message appears in the [console](/scripting/console).

## Variables

A variable created with `local` is private to its script file. A variable created without `local` belongs to the object that runs the script, and other scripts can read and change it. In the example above, another script can read `clicks` through the button's [script id](/scripting/names#script-ids).

Script variables last until the menu is opened again. Keep anything that must survive a change of menu in [`game.state`](/scripting/game#game-state).

## Global scripts

A global script provides functions and starting values to the whole game. To make one, create a [script asset](/assets/script#global-scripts) and check **Global** in the inspector while its tab is open. A schematic asset can be global too.

A global script runs once each time the game starts, before the entry menu opens. Keep these points in mind:

- Its functions have no `self` or `parent`. Pass an object to the function as an argument when the function needs one.
- No menu is open while the file first runs, so `game.currentMenu` is `nil` and `game.registerKey` raises an error there. Both work inside functions that you call later.
- Events such as `onLoad` in a global script are never called.
- A menu or component script that defines a function with the same name uses its own function in place of the global one.
- Every script can read a global variable. Assigning the same name from a menu or component script creates a separate variable on that object, and the global value stays as it was. Keep values that several scripts change in `game.state`.

When the project has several global scripts, they run in the order listed under **Load order** in [Properties](/editor/properties). If two define a function with the same name, the later one wins.

This global script sets a starting number of coins and adds a function that changes it. Create a script asset, paste this in, and check **Global**.

```lua
game.state.coins = 0

function addCoins(amount)
  game.state.coins = game.state.coins + amount
  return game.state.coins
end
```

This script calls the function when the player clicks. Put it in a button's local script.

```lua
function onInteract()
  local total = addCoins(5)
  self.text = "Coins: " .. total
end
```

## Related

- [Names](/scripting/names)
- [Events](/scripting/events)
- [Script asset](/assets/script)
- [Schematic](/assets/schematic)
