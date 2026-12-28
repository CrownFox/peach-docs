# Composite

A composite is a group of components that you build once and place as many times as you like, such as a health bar, a save slot, or a character. Editing the composite updates every place it is used, and each placed copy can show its own values.

## Create one

Right-click a folder in the [project tree](/editor/project-tree) and choose **New composite**. The composite opens in its own tab as a [canvas](/editor/canvas). Right-click the canvas and choose **Add** to place components.

## Place it on a canvas

1. Open a menu, a scene, or another composite.
2. Right-click the canvas and choose **Add**, then **Layout**, then **Composite**. This adds a [composite slot](/components/composite-slot).
3. In the inspector, choose your composite in the **Composite** field.

The slot keeps the composite's proportions and centers it inside the slot's rectangle. **Open composite** in the inspector opens the composite for editing. A composite cannot contain itself, or a composite that already contains it.

## Settings

| Setting | What it does | Default |
| --- | --- | --- |
| **Width**, **Height** | Size of the composite's canvas in pixels. The smallest is 32 × 32. | 880 × 495 |
| **Origin X**, **Origin Y** | The point on the composite that a slot's **X** and **Y** place. `0, 0` is the top left. | 0, 0 |
| **Grid**, **Snap** | Grid spacing, and whether components line up with it as you move them. | 16, off |
| Script field | The composite's [script](/assets/script) or [schematic](/assets/schematic). | A new script with empty functions |

These settings are on the composite's own tab. Size, origin, and grid are along the bottom.

## Scripts

Every placed copy runs the composite's script separately, so two copies keep separate values.

| Function | Runs when |
| --- | --- |
| `onLoad()` | The copy is created. |
| `onShow()` | The copy first appears during a menu visit. |
| `onUpdate(dt)` | Every frame while the copy is on screen. `dt` is the time since the last frame, in seconds. |

Inside the script, `self` is the copy, and the components inside it are reached by [script id](/components/#shared-fields), such as `self.caption`.

## Give each copy its own values

A composite script can declare [properties](/scripting/properties). Each property appears as a field in the inspector when you select a slot, so you can type a different value for each copy.

This composite script shows a property called **Title** in a label. It goes in the composite's script, and the composite needs a label with the script id `caption`.

```lua
---@property title string "Title"

function onLoad()
  self.caption.text = title
end
```

Place the composite twice and type a different **Title** on each slot. Each copy shows its own text.

A menu script reaches a component inside a copy through the slot. If the slot's script id is `tag`, this line in the menu's script changes that copy's label:

```lua
game.currentMenu.tag.caption.text = "Ready"
```

## Related

- [Composite slot](/components/composite-slot)
- [Composite copy in Lua](/scripting/composite)
- [Canvas](/editor/canvas)
