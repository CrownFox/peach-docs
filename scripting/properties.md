# Properties

A script property is a setting that a component's script or a composite's script adds to the inspector. Use one when several copies share a script but need different values, such as the page each dialogue button opens or the name on each item card.

## Declare a property

Write one `---@property` line for each property at the top of the script, before the first line of code. Each line gives the variable name, the type, and the label shown in the inspector, in quotes.

```lua
---@property item_name string "Item name"
---@property price integer "Price"
```

Select the component, or the composite slot for a composite, and fill in the new fields in the inspector. Each placed copy stores its own values. The script reads each value as a variable with the property's name, and other scripts can read it through the script id, as in `game.currentMenu.card.price`.

## Types

| Type | Value when empty | Notes |
| --- | --- | --- |
| `string`, `text` | `""` | Both hold text. |
| `integer` | `0` | A fraction is dropped. |
| `float`, `number` | `0` | Any number. `number` creates the same kind of setting as `float`. |
| `boolean` | `false` | A checkbox. |
| `bookPage` | `""` | When a book and page are both chosen, a table with `book` and `page`. Pass it to [`viewer:load`](/scripting/page-load). |
| `menu`, `button`, `image`, `audio`, `script`, `panel`, `collection`, `book`, `composite`, `scene`, `tileset`, `sprite` | `""` | The [path](/scripting/paths) of the chosen asset. |

A line with a type that is not in this table is ignored. So are the names `self`, `parent`, and `new`. If two lines use the same name, the first one counts. Choose names that are different from the component's own [properties](/components/#shared-lua-properties), such as `text` or `width`.

Menu, scene, and book page scripts do not have properties.

## Change a property while playing

When the script starts, Peach puts the value from the inspector into the property's variable. Your script can then assign a new value to that variable. The new value stays when a modal closes and when the player returns to the menu with **Back**.

If you change the property's value in the inspector while the game is running, Peach writes the new inspector value into the variable. This also works for components inside frames.

## Example

This script shows each card's name and price. Put it in a composite's script. The composite needs a label with the script id `caption`.

```lua
---@property item_name string "Item name"
---@property price integer "Price"

function onLoad()
  self.caption.text = item_name .. ": " .. math.floor(price) .. " coins"
end
```

## Type hints for schematics

A `---@types` comment tells the schematic editor what types a function takes and returns, so that its nodes show matching pins. Put it at the end of the `function` line, or on the line above, to name the argument types in order. Put it at the end of a `return` line to name the result types. The comment has no effect on how Lua runs.

```lua
math_tools = {}

function math_tools.double(amount) ---@types number
  return amount * 2 ---@types number
end
```

Types are `boolean`, `number`, `integer`, `float`, `string`, `text`, `table`, `collection`, `entry`, `point`, `slot`, `audio`, or a name of your own.

## Related

- [Composite slot](/components/composite-slot)
- [Property node](/schematics/property)
- [Scripts](/scripting/scripts)
