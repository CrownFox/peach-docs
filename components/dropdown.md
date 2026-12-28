# Dropdown

A dropdown shows the selected option and opens a list when the player clicks it. Use it to pick one answer from a list without taking up much space.

## Add it to a canvas

Right-click the canvas and choose **Add** > **Input** > **Dropdown**. A new dropdown has two options, **First** and **Second**, with **First** selected.

## Inspector fields

A dropdown has the [shared fields](/components/) and these:

| Field | What it does |
| --- | --- |
| **Panel** | An optional [panel](/assets/panel) drawn behind the dropdown. |
| **Value** | The option selected at the start. Choose **None** to start with nothing selected. |
| **Options** | One row for each option, holding the label the player reads. **×** removes the option. Removing the selected option selects the first one left. |
| **Add option** | Adds an option labelled **Option**. |
| **Font**, **Font size**, **Text color** | How the text looks. A new dropdown has font size 20. |

## Option ids

Each option has an id, a long code that the editor creates. Scripts use ids to say which option is selected. An option keeps its id when you change its label.

The inspector shows each option's id in a read-only field labeled **id**, below the option. Click the field to select the whole id, then copy it.

## Lua

A dropdown has the [shared Lua properties](/components/) and these:

| Name | What it is |
| --- | --- |
| `value` | The id of the selected option, or `nil` when nothing is selected. |
| `panel` | The path of the panel. |

You can set `value` to the id of one of the dropdown's options. Set it to `""` to clear the selection. Setting it to `nil` brings back the **Value** chosen in the inspector. An id that does not belong to the dropdown is an error.

## Events

`onChange()` runs when the player picks a different option. A change made by a script does not run it.

## Examples

This script prints the id of the option the player picks. Put it in the dropdown's script.

```lua
function onChange()
  print(self.value)
end
```

This script lets the player press a button only after picking a different option. Put it in the dropdown's script, and give a [button](/components/button) on the same canvas the script id `apply`.

```lua
local startingValue

function onLoad()
  startingValue = self.value
  parent.apply.enabled = false
end

function onChange()
  parent.apply.enabled = self.value ~= startingValue
end
```

## Related

- [Toggle group](/components/toggle-group)
- [Page viewer](/components/page-viewer), which can show dropdowns written into a book page
