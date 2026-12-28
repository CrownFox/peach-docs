# First project

This walkthrough takes you from an empty project to a menu with a button that reacts when you click it. It shows the basic steps you repeat in every game: create an asset, place things on it, add behavior, and play it. [Install](/getting-started/install) and start the editor before you begin.

## Create the project

A project is a folder on your computer that holds everything in your game.

1. On the welcome screen, click **New project**. You can also click **New** on the toolbar.
2. Type a **Name** for your game.
3. Click **Choose folder** and pick the folder that the project should go in.

Peach creates a new folder with your project's name inside the folder you picked, and opens it.

## Make a menu

A [menu](/assets/menu) is one screen of your game. It is an [asset](/glossary), which is an item listed in the project tree on the left. Assets are created inside folders, so make a folder first.

1. Right-click the empty space in the project tree and choose **New folder**.
2. Type `Menus` and press **Enter**.
3. Right-click the `Menus` folder and choose **New menu**.
4. Type `Main Menu` and press **Enter**. The menu opens in its own tab.
5. Click **Set as entry point** above the canvas.

The canvas is the area that shows what the player will see. The entry menu is the menu the game starts on, and **Start** stays unavailable until you have set one.

![Project tree](/images/project-tree.png)

The screenshot shows a project that also has a script and a sprite in their own folders.

## Add a button

A [component](/components/) is something you place on a menu, such as a button, a picture, or a piece of text.

1. Right-click the canvas and choose **Add**, then **Input**, then **Button**. A button appears in the lower middle of the canvas and is selected.
2. In the inspector on the right, set **Text** to `Click me`.
3. Drag the button where you want it, and drag one of its handles to resize it.

A new button has no artwork, so the canvas marks it **No button**. In the game, you see its text on its own, and it can still be clicked.

![A finished Main Menu canvas with a title and three buttons, the Layers panel on the left, and the New Game button selected](/images/menu-canvas.png)

The screenshot shows a finished main menu with a title and three buttons that have artwork.

## Make the button respond

A script is a short piece of [Lua](/scripting/scripts) code that runs when something happens. Here it runs when the player clicks the button.

1. With the button selected, find the script field in the inspector. This is the control that attaches a script to the button, and it reads **No script**.
2. Click it, point to **Script**, and choose **New Script**. A script tab opens with some notes and two empty functions.
3. Add the line `self.text = "Clicked"` inside the `onInteract` function.

This function in the button's script changes the button's text when it is clicked:

```lua
function onInteract()
  self.text = "Clicked"
end
```

## Play it

1. Press **F5**. The **Game** tab opens and starts on your main menu.
2. Click the button. Its text changes to **Clicked**.
3. Press **Shift+F5** to stop the game and go back to the script.

You can also open the **Game** tab and click **Start** in the inspector. Your changes are saved automatically, so there is nothing to save by hand.

## Give the button artwork (optional)

You need an image file in PNG, JPEG, WebP, or GIF format.

1. Right-click a folder in the project tree and choose **New image**. Click **Import** in the window that opens, and choose your file.
2. Right-click a folder and choose **New button**. This creates a [button asset](/assets/button), which holds the artwork that one or more buttons can share. In its window, set **Default image** to the image you imported.
3. Go back to the `Main Menu` tab and select the button. In the inspector, set **Button** to your button asset.

In the window that lets you choose an asset, click the folder on the left, click the asset, and click **Select**. The button component takes the size of the image, so check its size and position afterwards.

## Next

- [Play and export](/getting-started/play-and-export) to test more and publish the game.
- [Project tree](/editor/project-tree) and [Canvas](/editor/canvas) for the rest of what you can do there.
- [Button component](/components/button) and [Scripts](/scripting/scripts).
