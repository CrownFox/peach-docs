# Peach manual

This folder holds the user manual for Peach Game Maker. The manual is a [VitePress](https://vitepress.dev/) site, and each page is a Markdown file.

## Preview the manual

Run these commands from the `documentation` folder:

```bash
npm install
npm run docs:dev
```

`npm run docs:dev` starts a local web server and prints the address to open. The site updates as you edit pages.

## Build the manual

`npm run docs:build` writes the finished site to `.vitepress/dist`. `npm run docs:preview` serves that build so you can check it.

The published manual is at [https://crownfox.github.io/peach-docs/](https://crownfox.github.io/peach-docs/). A GitHub Action builds and deploys that site on every push to `main`.

## Screenshots

The pages load screenshots from `public/images/`. Finished screenshots are supplied in `../DevShare/docs-images/`. To use one, copy it into `public/images/` under the same file name.
