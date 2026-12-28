# Install

Peach Game Maker runs from its source folder using Node.js. You install it once, and then start the editor with one command whenever you want to work.

## Requirements

- [Node.js](https://nodejs.org/) 22.12 or newer
- npm, which is included with Node.js
- An internet connection for the first installation

## Install and start the editor

Open a terminal in the `peach` folder and run these three commands:

```bash
npm install
npx install-electron
npm run dev
```

1. `npm install` downloads the libraries the editor uses.
2. `npx install-electron` downloads Electron, the program the editor runs inside.
3. `npm run dev` starts the editor.

After the first time, `npm run dev` is all you need. Run the first two commands again after you update the editor's source code.

The editor opens on the welcome screen, where you can create a project with **New project**, open one with **Open project**, or pick one from **Recent projects**. The recent list appears after you have opened a project.

![Welcome screen](/images/welcome.png)

## Other commands

These commands are also run from the `peach` folder.

| Command | What it does |
| --- | --- |
| `npm run build` | Builds the editor into the `out/` folder. |
| `npm run preview` | Builds the editor and runs the built version. |
| `npm test` | Runs the automated tests. |
| `npm run typecheck` | Checks the editor's source code for type errors. |

## Next

- [First project](/getting-started/first-project)
- [Play and export](/getting-started/play-and-export)
