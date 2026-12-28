# For loop

A For loop node repeats a flow path once for each whole step from one number to another. Use it to do the same thing several times.

## Add it

Right-click the graph and choose **Flow**, then **For loop**.

## Pins

| Pin | Direction | Type | Meaning |
| --- | --- | --- | --- |
| Flow | In | Flow | Starts the loop. |
| **first** | In | Number | Where counting starts. Starts as `1`. |
| **last** | In | Number | Where counting stops. This number is included. Starts as `1`. |
| **Loop** | Out | Flow | The path to repeat. |
| **Completed** | Out | Flow | Followed once, after the last repeat. |
| **index** | Out | Number | The number of the current repeat. Use it only in nodes on the **Loop** path. |

The count goes up by 1 each time. When **last** is smaller than **first**, the **Loop** path is skipped.

## Example

Set **last** to `3`, wire **index** into a **print** node on the **Loop** path, and put a second **print** node on **Completed**. The console shows `1`, `2`, `3`, and then `Done`.

```lua
function onLoad()
  for i_1a2b3c4d = 1, 3 do
    local r_5e6f7a8b = print(i_1a2b3c4d)
  end
  local r_9c0d1e2f = print("Done")
end
```

The name `i_1a2b3c4d` is generated for the loop's current number.

## Related

- [Sequence](/schematics/sequence)
- [Math](/schematics/math)
