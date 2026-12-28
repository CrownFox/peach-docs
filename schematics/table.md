# Table

A table is a group of named values kept together, such as a list of a game's controls. A Table node builds one.

## Add it

Right-click the graph and choose **Data**, then **Table**. A new node is an empty table.

- To add a named value, called a property, right-click the node and choose **Add Property**.
- To remove one, right-click its row and choose **Delete property**.

A property here is one entry in the table. The inspector settings made by a [Property](/schematics/property) node are a separate thing.

## Pins

| Pin | Direction | Type | Meaning |
| --- | --- | --- | --- |
| **table** | Out | Table | The finished table. |
| One for each property | In | Any | The property's value. Each row has a field for the name, followed by a field for the value. |

A value field saves `true` and `false` as true and false, a number as a number, and anything else as text.

## Keep one table

The Lua writes a new table everywhere the **table** pin is used. To share one table, wire it into a [Variable](/schematics/variable) with **type** set to `table`, and read the variable with [Get](/schematics/get).

## Example

A Table node with a property `jump`, fed by a [Key](/schematics/key) node set to `BTN_SPACE`, and a property `max jumps` with `2` typed in, stored in a Variable named `controls`, makes this:

```lua
local controls = { jump = BTN_SPACE, ["max jumps"] = "2" }
```

A name with a space in it is written in brackets.

## Related

- [Variable](/schematics/variable)
- [Get](/schematics/get)
- [As table](/schematics/as-table)
