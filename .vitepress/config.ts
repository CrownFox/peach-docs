import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Peach Game Maker',
  description: 'Manual for Peach Game Maker',
  appearance: 'dark',
  base: '/peach-docs/',
  ignoreDeadLinks: false,
  themeConfig: {
    nav: [
      { text: 'Getting started', link: '/getting-started/install' },
      { text: 'Editor', link: '/editor/window' },
      { text: 'Scripting', link: '/scripting/scripts' },
      { text: 'Schematics', link: '/schematics/' }
    ],
    sidebar: [
      {
        text: 'Start',
        items: [
          { text: 'Home', link: '/' },
          { text: 'Install', link: '/getting-started/install' },
          { text: 'First project', link: '/getting-started/first-project' },
          { text: 'Play and export', link: '/getting-started/play-and-export' }
        ]
      },
      {
        text: 'Editor',
        items: [
          { text: 'Window', link: '/editor/window' },
          { text: 'Project tree', link: '/editor/project-tree' },
          { text: 'Game', link: '/editor/game' },
          { text: 'Workspace', link: '/editor/workspace' },
          { text: 'Canvas', link: '/editor/canvas' },
          { text: 'Layers', link: '/editor/layers' },
          { text: 'Properties', link: '/editor/properties' },
          { text: 'Style', link: '/editor/style' },
          { text: 'Export', link: '/editor/export' }
        ]
      },
      {
        text: 'Assets',
        collapsed: false,
        items: [
          { text: 'Menu', link: '/assets/menu' },
          { text: 'Scene', link: '/assets/scene' },
          { text: 'Composite', link: '/assets/composite' },
          { text: 'Image', link: '/assets/image' },
          { text: 'Audio', link: '/assets/audio' },
          { text: 'Button', link: '/assets/button' },
          { text: 'Panel', link: '/assets/panel' },
          { text: 'Tileset', link: '/assets/tileset' },
          { text: 'Sprite', link: '/assets/sprite' },
          { text: 'Script', link: '/assets/script' },
          { text: 'Schematic', link: '/assets/schematic' },
          { text: 'Mixin', link: '/assets/mixin' },
          { text: 'Collection', link: '/assets/collection' },
          { text: 'Book', link: '/assets/book' }
        ]
      },
      {
        text: 'Components',
        collapsed: false,
        items: [
          { text: 'Shared fields', link: '/components/' },
          { text: 'Button', link: '/components/button' },
          { text: 'Image', link: '/components/image' },
          { text: 'Sprite', link: '/components/sprite' },
          { text: 'Panel', link: '/components/panel' },
          { text: 'Label', link: '/components/label' },
          { text: 'Meter', link: '/components/meter' },
          { text: 'Tile', link: '/components/tile' },
          { text: 'Tilemap', link: '/components/tilemap' },
          { text: 'Text block', link: '/components/text-block' },
          { text: 'Text', link: '/components/text' },
          { text: 'Text area', link: '/components/text-area' },
          { text: 'Toggle', link: '/components/toggle' },
          { text: 'Toggle group', link: '/components/toggle-group' },
          { text: 'Slider', link: '/components/slider' },
          { text: 'Dropdown', link: '/components/dropdown' },
          { text: 'Page viewer', link: '/components/page-viewer' },
          { text: 'Composite slot', link: '/components/composite-slot' },
          { text: 'Scene viewer', link: '/components/scene-viewer' },
          { text: 'Z field', link: '/components/z-field' },
          { text: 'Vertical frame', link: '/components/vertical-frame' },
          { text: 'Horizontal frame', link: '/components/horizontal-frame' },
          { text: 'Grid frame', link: '/components/grid-frame' },
          { text: 'Collider', link: '/components/collider' }
        ]
      },
      {
        text: 'Scripting',
        collapsed: false,
        items: [
          { text: 'Scripts', link: '/scripting/scripts' },
          { text: 'Names', link: '/scripting/names' },
          { text: 'Events', link: '/scripting/events' },
          { text: 'Properties', link: '/scripting/properties' },
          { text: 'Paths', link: '/scripting/paths' },
          { text: 'Visits', link: '/scripting/visits' },
          { text: 'Console', link: '/scripting/console' },
          { text: 'game', link: '/scripting/game' },
          { text: 'Audio player', link: '/scripting/audio-player' },
          { text: 'Collection', link: '/scripting/collection' },
          { text: 'Book and page', link: '/scripting/book-page' },
          { text: 'new', link: '/scripting/new' },
          { text: 'Keys', link: '/scripting/keys' },
          { text: 'Menu canvas', link: '/scripting/menu' },
          { text: 'Scene canvas', link: '/scripting/scene' },
          { text: 'Composite copy', link: '/scripting/composite' },
          { text: 'game.registerKey', link: '/scripting/register-key' },
          { text: 'game.loadCollection', link: '/scripting/load-collection' },
          { text: 'viewer:load', link: '/scripting/page-load' }
        ]
      },
      {
        text: 'Schematics',
        collapsed: false,
        items: [
          { text: 'Overview', link: '/schematics/' },
          { text: 'Event', link: '/schematics/event' },
          { text: 'Function', link: '/schematics/function' },
          { text: 'Return', link: '/schematics/return' },
          { text: 'Branch', link: '/schematics/branch' },
          { text: 'Sequence', link: '/schematics/sequence' },
          { text: 'For loop', link: '/schematics/for-loop' },
          { text: 'Variable', link: '/schematics/variable' },
          { text: 'Property', link: '/schematics/property' },
          { text: 'Get', link: '/schematics/get' },
          { text: 'Set', link: '/schematics/set' },
          { text: 'Call', link: '/schematics/call' },
          { text: 'Object', link: '/schematics/object' },
          { text: 'New Component', link: '/schematics/spawn' },
          { text: 'Table', link: '/schematics/table' },
          { text: 'Key', link: '/schematics/key' },
          { text: 'Literal', link: '/schematics/literal' },
          { text: 'Math', link: '/schematics/math' },
          { text: 'Compare', link: '/schematics/compare' },
          { text: 'Logic', link: '/schematics/logic' },
          { text: 'As table', link: '/schematics/as-table' },
          { text: 'Lua', link: '/schematics/lua' }
        ]
      },
      {
        text: 'Reference',
        items: [
          { text: 'Glossary', link: '/glossary' },
          { text: 'Shortcuts', link: '/shortcuts' },
          { text: 'Changelog', link: '/changelog' }
        ]
      }
    ],
    search: { provider: 'local' },
    outline: { level: [2, 3] }
  }
})
