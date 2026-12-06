# Mobility Intel: Web UI

Main web application of the Mobility Intel platform (the "Experience UI"), built with **Angular 9 and TypeScript**. It consumes the [Mobility Intel Engine](https://github.com/hasanrihawi/MobilityIntelEngine) REST API.

> Imported from Azure DevOps with its **full commit history**.

## Highlights

- Angular single-page app with lazy-loaded modules, routing and authentication
- Progressive Web App (service worker via `ngsw-config.json`)
- Internationalisation with `ngx-translate`
- Bootstrap based UI (`ng-bootstrap`), SCSS styling
- Unit tests with Jest, end-to-end tests, linting (TSLint, Stylelint, HTMLHint) and Prettier

## Getting started

```bash
npm install
npm start          # dev server with proxy to the API, served over HTTPS
```

Useful scripts:

| Script | What it does |
|---|---|
| `npm run build` | Production build |
| `npm run build-dev` | Dev-configuration build |
| `npm test` / `npm run test:ci` | Unit tests (and lint in CI) |
| `npm run e2e` | End-to-end tests |
| `npm run lint` | TypeScript, SCSS and HTML linting |
| `npm run translations:extract` | Extract translation keys |
| `npm run docs` | Browse the developer docs in `docs/` |

The dev server proxies API calls according to `proxy.conf.js`.

## Related repositories

[Engine (API)](https://github.com/hasanrihawi/MobilityIntelEngine) · [Control panel](https://github.com/hasanrihawi/MobilityIntelControlPanel) · [Mobile app](https://github.com/hasanrihawi/MobilityIntelMobileApp)
