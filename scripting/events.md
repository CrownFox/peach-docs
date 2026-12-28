# Events

An event is a function you write in a script that the game calls when something happens. Use events to set things up when a menu opens, to respond to the player, and to run code while the game plays. Define each event under its exact name, without `local`.

## Event list

| Event | Script of | Runs when |
| --- | --- | --- |
| `onLoad()` | Menu, scene, composite, component, [book page](/scripting/book-page) | The object's menu opens, its page is shown, or a script adds it. |
| `onShow()` | Scene, composite slot | The scene or composite is first shown. |
| `onUpdate(dt)` | Menu, scene, composite | Every frame while the game runs. |
| `onInteract()` | Button, image, sprite | The player clicks it, or a script calls its `click()` method. |
| `onChange()` | Text, text area, toggle, toggle group, slider, dropdown, page viewer | The player changes its value. |
| `onMouseDown()` | Menu, scene, composite, component | The mouse button is pressed over it. |
| `onMouseUp()` | Menu, scene, composite, component | The mouse button is released over it. |
| `onMouseEnter()` | Menu, scene, composite, component | The pointer moves onto it. |
| `onMouseLeave()` | Menu, scene, composite, component | The pointer moves off it. |
| `onFrame(frame, animation)` | Sprite | Its animation shows a new frame. |
| `onFrameEvent(event)` | Sprite | Its animation reaches a frame that has an event name. |
| `onLoop(animation)` | Sprite | Its animation starts over. |
| `onFinish(animation)` | Sprite | Its animation ends. |

The sprite events and their arguments are described on [Sprite](/components/sprite).

A composite's events come from the script of the composite asset. Each placed copy runs them separately.

## When a menu opens

The code outside functions in every script runs first. After that, events run in this order:

1. `onLoad` of book pages shown on the menu.
2. For scenes shown on the menu: `onLoad` of the components in the scene, then of the scene, then `onShow`.
3. `onLoad` of the menu's components and composites. Items inside a composite or frame run before the composite or frame itself.
4. `onShow` of composites.
5. `onLoad` of the menu.

A menu's `onLoad` is therefore the last to run, and everything on the menu is ready inside it.

A component added with [`new`](/scripting/new) runs `onLoad` before `new` returns. A composite added this way also runs `onShow`.

## While the game runs

`onUpdate(dt)` receives `dt`, the time since the previous frame in seconds. It is never more than `0.1`. Multiply speeds by `dt` so that movement is the same on every computer.

`onUpdate` runs for the current menu, or for the top [modal](/scripting/game#modals) while one is open. A menu behind a modal pauses. A hidden composite still receives `onLoad`, `onShow`, and `onUpdate`. A scene receives `onUpdate` while a visible scene viewer shows it.

## Clicks and the pointer

`onInteract` does not run on a component that is hidden or disabled, or that sits inside something hidden or disabled.

The four pointer events go to the component in front under the pointer, then to each thing that holds it, ending with the menu. Hidden and disabled components do not receive them, and neither do colliders and Z fields. The mouse button events use the primary button.

`onChange` runs for changes the player makes. A value set by a script does not run it.

## Errors in an event

An error stops that function, and the message appears in the [console](/scripting/console). If `onUpdate` or a sprite event raises an error, that event stops running for that object until the object is created again.

## Example

This script shows a message after the menu has been open for three seconds. Put it in the menu's script. It expects a label with the script id `hint`.

```lua
elapsed = 0

function onLoad()
  self.hint.visible = false
end

function onUpdate(dt)
  elapsed = elapsed + dt
  if elapsed >= 3 then
    self.hint.visible = true
  end
end
```

This script changes a button's color while the pointer is over it. Put it in the button's script.

```lua
function onMouseEnter()
  self.color = "#ffd080"
end

function onMouseLeave()
  self.color = nil
end
```

## Related

- [Scripts](/scripting/scripts)
- [Visits](/scripting/visits)
- [Event node](/schematics/event)
