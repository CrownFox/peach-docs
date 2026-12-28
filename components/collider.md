# Collider

A collider is an invisible area that scripts can test for overlaps. Use it to find out whether a character is touching a wall, a hazard, or a door. The editor draws its outline so that you can place it, and the player never sees it.

## Add it to a canvas

Right-click a menu, scene, or composite canvas and choose **Add** > **Physics** > **Collider**. Move and resize it to cover the area you want to test.

## Inspector fields

A collider has the [shared fields](/components/) and these:

| Field | What it does |
| --- | --- |
| **Shape** | **Square** (the default) fills the collider's rectangle. **Circle** is the circle or oval that fits inside that rectangle. |
| **Tags** | Words that say what the collider is, separated by commas, such as `solid, hurt`. A script asks for colliders by tag. |
| **Enabled** | On by default. A disabled collider takes no part in collisions. |

**Color** changes the color of the outline in the editor. **Visible** has no effect on collisions: a hidden collider still collides.

## What collides with what

Nothing happens on its own when colliders overlap. A script asks, usually every frame in the `onUpdate` of a menu, scene, or composite.

- All colliders on a menu can find each other, including those inside composites, frames, and Z fields.
- Colliders in a scene find only colliders in the same scene, and the menu showing the scene cannot find them.
- A disabled composite, frame, or Z field turns off the colliders inside it.
- A collider inside a frame counts only for the part that lies within the frame.

Colliders whose edges touch count as overlapping.

## Lua

A collider has the [shared Lua properties](/components/) and these:

| Name | What it is |
| --- | --- |
| `tags` | The list of tags, such as `{"solid", "hurt"}`. You can set it. |
| `shape` | `"square"` or `"circle"`. Read only. |
| `collisionWith(tags)` | The other enabled colliders that overlap this one and have at least one of these tags. Call it with a colon. |

`collisionWith` returns a list, which is empty when nothing matches. Each entry has:

| Name | What it is |
| --- | --- |
| `collider` | The other collider, so you can read its `name`, `tags`, and other properties. |
| `x`, `y` | Its position in the pixels of the menu or scene. |

A menu, scene, or composite also has `collisionAt(x, y, tags)`, which returns the same kind of list for the colliders that contain a point.

A script can add a collider with `new.collider(shape, scriptId)`, for example `game.currentMenu.new.collider("circle", "blast")`. It appears at the top left with no tags, so set its position, size, and `tags`. See [new](/scripting/new).

## Events

A collider's script receives `onLoad()`. A collider does not receive pointer events and does not block clicks.

## Example

This script prints a message while the player's area touches a hazard. Put it in the menu's script, give one collider the script id `player`, and tag another collider `hurt`.

```lua
function onUpdate(dt)
  local hits = self.player:collisionWith({"hurt"})
  if #hits > 0 then
    print("Touching " .. hits[1].collider.name)
  end
end
```

## Related

- [Z field](/components/z-field)
- [Menu canvas](/scripting/menu)
