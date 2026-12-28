# Console

The console shows messages from your scripts and the errors they raise while you test the game. Use `print` to check what a script is doing. It appears in the **Game** tab's inspector. Exported games have no console.

## print

```lua
print(...)
```

`print` accepts any number of values and writes them on one line, separated by tabs. It writes strings and numbers. Other values, including `true`, `false`, `nil`, and tables, show as `?`. Wrap them in `tostring` to see them.

Positions and sizes are numbers with a decimal point, so a width of `50` prints as `50.0`. Use `math.floor` for a whole number.

This script prints a few values when the menu opens. Put it in the menu's script.

```lua
function onLoad()
  print("Size:", math.floor(self.width), math.floor(self.height))
  print("Has items:", tostring(game.state.items ~= nil))
end
```

The console keeps the last 200 lines.

## Errors

When a script raises an error, the console shows where it happened and the message. For example, this line comes from line 2 of a button's local script:

```
go onInteract: go inline:2: attempt to concatenate a nil value
```

The first part names the component and event. A script from an asset is shown with the word `script` after its name, and a local script with the word `inline`.

The game keeps running after an error. Only the function that raised it stops.

## Lua libraries

Scripts can use Lua's basic functions, such as `type`, `tostring`, `tonumber`, `pairs`, `ipairs`, `pcall`, and `error`, and the `string`, `table`, `math`, and `utf8` libraries. The `io`, `os`, `debug`, `package`, and `coroutine` libraries are not available, and neither are `require`, `load`, and `dofile`. To share code between scripts, use a [global script](/scripting/scripts#global-scripts).

## Related

- [Game tab](/editor/game)
- [Scripts](/scripting/scripts)
