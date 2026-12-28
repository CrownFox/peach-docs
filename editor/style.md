# Style

The **Input style** window sets how the text fields and dropdowns on book pages look in your game. A [book](/assets/book) holds pages of text, and a [page viewer](/components/page-viewer) shows them on screen. You write the style in CSS, the language web pages use for their appearance.

![Style](/images/style.png)

## Edit the game style

1. Click **Style** at the top of the project tree. The **Input style** window opens on the [Editor tab](/editor/workspace).
2. Set **Input** to **Text field** or **Dropdown**. Each has its own style.
3. Write CSS in the **Style** box.

The preview below the box shows two samples. The second is disabled, so you can check how that state looks.

## What you can write

Write one property and value per line, and end each with a semicolon:

```css
color: #ffdd88;
background: #222222;

&:hover {
  background: #333333;
}
```

The three blocks `&:hover`, `&:focus`, and `&:disabled` apply while the pointer is over the field, while the player is using it, and while it is disabled. Each block can appear once, and blocks cannot be placed inside each other. These are the only blocks allowed. Comments written as `/* like this */` are allowed.

The box suggests properties and values as you type, and **Tab** indents.

`!important`, `url(...)`, `expression(...)`, `javascript:`, and the characters `@ < > { } \` are not allowed inside a value. If the style has a mistake, a message appears under the box, and that whole style is ignored until you fix it.

## Style one page viewer or one field

The game style applies everywhere. You can add to it in two places:

- **One page viewer:** select it on the canvas and click **Input style** in the inspector.
- **One field:** select the text field or dropdown on a [book](/assets/book) page.

A field uses the game style, then the page viewer's additions, then its own. Where two of them set the same property, the later one wins. The fields in a disabled page viewer are disabled, so their `&:disabled` style applies.

## Related

- [Properties](/editor/properties)
- [Page viewer](/components/page-viewer)
- [Book](/assets/book)
