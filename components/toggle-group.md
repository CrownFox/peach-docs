# Toggle group

A toggle group shows a list of options that the player can tick. Use it for a single answer, such as a difficulty level, or for any number of answers, such as a set of extras.

## Add it to a canvas

Right-click the canvas and choose **Add** > **Input** > **Toggle group**. A new group has two options, **First** and **Second**, and neither is selected.

On the canvas, a toggle group shows only the labels of the options that are selected at the start, so a group with nothing selected looks empty. The **Game** tab shows every option with a tick box.

## Inspector fields

A toggle group has the [shared fields](/components/) and these:

| Field | What it does |
| --- | --- |
| **Panel** | An optional [panel](/assets/panel) drawn behind the group. |
| **Mode** | **One** (the default) allows at most one selected option. **Any** allows any number. Changing to **One** keeps only the first selected option. |
| **Options** | One row for each option. The tick box selects the option at the start. The text is the label the player reads. **×** removes the option. |
| **Add option** | Adds an option labelled **Option**. |
| **Font**, **Font size**, **Text color** | How the labels look. The font size starts at 20. |

In the game, the player clicks an option to select it. Clicking a selected option clears it, in both modes. The list scrolls when the options do not fit in the group.

## Option ids

Each option has an id, a long code that the editor creates. Scripts use ids to say which options are selected. An option keeps its id when you change its label.

The inspector shows each option's id in a read-only field labeled **id**, below the option. Click the field to select the whole id, then copy it.

## Lua

A toggle group has the [shared Lua properties](/components/) and these:

| Name | What it is |
| --- | --- |
| `value` | In **One** mode, the id of the selected option, or `nil` when nothing is selected. In **Any** mode, a list of the selected ids, which is empty when nothing is selected. |
| `panel` | The path of the panel. |

You can set `value` to an id in **One** mode, or to a list of ids in **Any** mode. To clear the selection, set it to `""` in **One** mode or `{}` in **Any** mode. Setting it to `nil` brings back the selection you made in the inspector. An id that does not belong to the group is an error.

## Events

`onChange()` runs when the player changes the selection. A change made by a script does not run it.

## Examples

This script prints the selected id in a group whose **Mode** is **One**. Put it in the toggle group's script.

```lua
function onChange()
  print(self.value)
end
```

This script shows how many options are selected in a group whose **Mode** is **Any**. Put it in the toggle group's script, and give a [label](/components/label) on the same canvas the script id `count`.

```lua
function onChange()
  parent.count.text = #self.value .. " selected"
end
```

## Related

- [Toggle](/components/toggle)
- [Dropdown](/components/dropdown)
