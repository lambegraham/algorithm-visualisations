# Algorithm Visualisations

Interactive, step-by-step traces for common data-structure and algorithm patterns. Each
visualisation shows the example input and output alongside the changing queue, stack, heap,
graph, grid, or array state.

[View the live site](https://algorithm-visualisations-nine.vercel.app)

## Features

- Fourteen interactive traces across trees, graphs, and arrays
- Play, pause, previous, next, and restart controls
- Responsive layouts with light and dark colour schemes
- Standalone routes suitable for Notion embeds
- Reference implementations with local syntax highlighting

## Development

Requires Node.js 22.12 or newer.

```bash
npm ci
npm run dev
```

The local site is served by Vite. Use the following checks before submitting changes:

```bash
npm test
npm run typecheck
npm run build
```

## Project structure

```text
src/                    React catalogue and tests
public/embed/           Trace configurations, runner, and shared styles
public/<problem>/       Standalone route wrappers
vercel.json             Routing and browser security headers
```

## Licence

This project is available under the [MIT Licence](LICENSE).
