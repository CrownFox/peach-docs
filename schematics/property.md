# Property

A Property node adds a setting of your own to a component or composite. The setting appears in the inspector, so each placed copy can have a different value, such as its own greeting.

## Add it

Right-click the graph and choose **Variables**, then **Property**. Use it in the schematic of a component or a composite. A menu or scene schematic gets no property fields.

## Pins

| Pin | Direction | Type | Meaning |
| --- | --- | --- | --- |
| **name** | In | Text | The name the schematic uses. Letters, digits, and `_`, not starting with a digit. Starts as `value`. The names `parent`, `self`, and `new` are reserved. |
| **type** | In | Text | The kind of setting. Starts as `string`. See the table below. |
| **label** | In | Text | The name shown in the inspector. Starts as `Value`. |
| **value** | Out | Follows **type** | What was entered in the inspector for this copy. |

Type one of these words in **type**:

| Type | Holds | When nothing is entered |
| --- | --- | --- |
| `string` or `text` | Text | Empty text |
| `integer` | A whole number | `0` |
| `float` or `number` | A number | `0` |
| `boolean` | True or false | False |
| `menu`, `button`, `image`, `audio`, `script`, `panel`, `collection`, `book`, `composite`, `scene`, `tileset`, `sprite` | An asset chosen in the inspector | Empty text |
| `bookPage` | A book and one of its pages | Empty text |

Spell the type exactly as shown. Any other word adds no setting. `number` and `float` create the same kind of setting.

## Example

On a button, a Property named `greeting` with the label `Greeting` feeds the **value** of a **Set text** node on **onLoad**. Select the button and type into the **Greeting** field in the inspector.

```lua
---@property greeting string "Greeting"

function onLoad()
  self.text = greeting
end
```

The `---@property` line is what creates the inspector field.

## Related

- [Properties](/scripting/properties)
- [Variable](/schematics/variable)
