# Names

Peach gives your scripts a few names for reaching the game and the objects in it. This page explains what those names mean and how one script reaches another object's components, variables, and functions.

## Built-in names

| Name | What it is |
| --- | --- |
| `game` | The running game: menus, saves, sound, and more. See [game](/scripting/game). |
| `self` | The object whose script this is, such as a button or a menu. |
| `parent` | What holds the component: a menu, scene, composite, or frame. It is `nil` in the script of a menu or scene. |
| `print` | Writes to the [console](/scripting/console). |
| `BTN_A`, `BTN_SPACE`, ... | Names of keyboard keys. See [Keys](/scripting/keys). |

Properties of an object need `self.` in front. In a button's script, `self.x = 10` moves the button, while `x = 10` only creates a variable named `x`.

To create components, use `self.new` or another object's `new`. See [new](/scripting/new).

## Script ids

A script id is the name that scripts use for a component. Type it in the **Script id** box in the inspector, or give one to a component that a script adds. It uses letters, numbers, and underscores, starts with a letter or underscore. `new` and `parent` are reserved.

Script ids are unique among the components directly on a canvas and those inside its [Z fields](/components/z-field). Each frame has its own set of script ids, and the components directly inside that frame must have different ids from one another. Components in different frames can use the same id, because a script reaches each one through its frame. For example, `self.left.play` and `self.right.play` reach two different components.

When you move a component into a frame, out of a frame, or from one frame to another, Peach renames its script id if the destination already uses that id. It adds a number, so `play` becomes `play2`, or the next free number. Update any scripts that use the old id.

Reach a component through the object that holds it:

| Where the script is | How to reach a component with the script id `play` |
| --- | --- |
| The menu's script | `self.play` |
| Another component on the same canvas | `parent.play` |
| Any script, for a component on the current menu | `game.currentMenu.play` |
| Any script, for `play` inside a composite slot with the script id `card` | `game.currentMenu.card.play` |
| Any script, for `play` inside a scene shown by the viewer `camera` | `game.currentMenu.camera.play` |

A component inside a frame is reached through the frame, as in `game.currentMenu.row.play`, so give the frame a script id too. A component inside a [Z field](/components/z-field) is reached from the canvas itself, as in `game.currentMenu.play`.

A script id that no component has gives `nil`. The script id on its own, such as `play`, does not reach the component: write `self.play` or `parent.play`.

## How Peach looks up a name

When a script uses a name on its own, Peach looks in this order:

1. Variables and functions of the script's own object.
2. Those of what holds it, moving outward to the menu. A scene's script looks in the scene and then in the menu showing it.
3. Those of [global scripts](/scripting/scripts#global-scripts) and Lua's own functions.

A component's script can therefore call a function written in its menu's script by name alone. Assigning a value without `local` always creates or changes a variable on the script's own object. To change a menu's variable from a component, name the menu, as in `game.currentMenu.score = 1`.

## Use another object's variables and functions

Variables and functions created without `local` can be used from other scripts through the object that owns them. Call a function with a dot.

This script stores a score on the menu and offers a function that adds to it. Put it in the menu's script. It expects a label with the script id `total`.

```lua
score = 0

function addScore(points)
  score = score + points
  self.total.text = "Score: " .. score
end
```

This script calls that function when clicked. Put it in the script of a button on the same menu.

```lua
function onInteract()
  game.currentMenu.addScore(10)
  print(game.currentMenu.score)
end
```

A colon passes the object in front of it as the first argument, so `game.currentMenu:addScore(10)` would give the menu to `points`. Use a colon for the built-in methods that are documented with one, such as `viewer:load(...)` or `player:collisionWith(...)`. Use a dot for `new` and for functions such as `addScore`. A function that you define with a colon, such as `function parent:submit()`, expects the object, so call it with a colon.

A script id takes priority over a variable or function with the same name. If the menu has a component with the script id `addScore`, `game.currentMenu.addScore` is that component. A script cannot assign a value to a name that is a script id.

## Related

- [Scripts](/scripting/scripts)
- [Menu canvas](/scripting/menu)
- [Composite copy](/scripting/composite)
- [Scene canvas](/scripting/scene)
