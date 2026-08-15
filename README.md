# Guozhi (Sam) Chen — Personal Portfolio

A responsive professional portfolio presenting my IT support experience, web development work, postgraduate computing projects, and operational background.

**Live site:** [gchensam.com](https://gchensam.com)

![Guozhi (Sam) Chen portfolio home page](docs/screenshots/portfolio-home.png)

## Purpose

This site gives recruiters and hiring managers a concise, evidence-based view of how I combine:

- front-end development and website maintenance;
- systems, network, POS, and user support;
- REST/HTTP/JSON integration and data work;
- documentation, troubleshooting, and process improvement; and
- practical retail, inventory, and logistics operations.

## Key Features

- **Responsive design** — layouts adapt across desktop, tablet, and mobile breakpoints.
- **Single-page experience** — navigation, project filtering, and project selection happen without full-page reloads.
- **MVVM-aligned structure** — the view, interface state, portfolio model, and data endpoint are separated.
- **AJAX data loading** — project evidence is requested asynchronously from a JSON endpoint, with a local fallback for resilience.
- **Accessible interaction** — semantic headings, keyboard-visible focus states, labelled controls, reduced-motion support, and readable colour contrast.
- **Custom-domain deployment** — the production site is served over HTTPS at `gchensam.com`.

## Architecture

```mermaid
flowchart LR
    V["View<br/>app/page.tsx"]
    VM["ViewModel<br/>usePortfolioViewModel.ts"]
    API["AJAX endpoint<br/>/api/portfolio"]
    M["Portfolio model<br/>portfolio.ts"]

    V -->|user filters and selection| VM
    VM -->|fetch JSON| API
    API -->|read portfolio data| M
    M -->|local fallback| VM
    VM -->|rendered state| V
```

The model in `app/model/portfolio.ts` is the authoritative content source. The view-model manages filtering, active-project state, loading state, and the asynchronous request. The page component remains focused on presentation and interaction.

## Technology

- React 19 and TypeScript
- Vinext and Vite
- HTML5 and modern CSS
- REST-style JSON route and Fetch API
- Node.js and NPM
- Cloudflare-compatible deployment
- Node test runner and ESLint

## Project Structure

```text
app/
├── api/portfolio/route.ts          # JSON endpoint
├── model/portfolio.ts              # typed portfolio content model
├── view-model/usePortfolioViewModel.ts
├── globals.css                     # responsive visual system
├── layout.tsx                      # metadata and page shell
└── page.tsx                        # portfolio view
tests/
└── rendered-html.test.mjs          # rendered-output and architecture checks
docs/screenshots/
└── portfolio-home.png              # current desktop preview
```

## Run Locally

Requirements: Node.js `22.13.0` or later.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Validate

```bash
npm run lint
npm test
```

The automated checks verify that the portfolio renders successfully, keeps the model/view-model/view/API responsibilities separate, and retains its responsive and reduced-motion behaviour.

## Build

```bash
npm run build
```

The generated application is suitable for its current Cloudflare-compatible production environment.

## Contact

- Portfolio: [gchensam.com](https://gchensam.com)
- LinkedIn: [linkedin.com/in/gchen-sam](https://www.linkedin.com/in/gchen-sam)
- Email: [gchen.sam@gmail.com](mailto:gchen.sam@gmail.com)

---

Designed, maintained, tested, and deployed as an ongoing professional portfolio by Guozhi (Sam) Chen.
