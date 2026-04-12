# TOTP Tools

A web-based TOTP (Time-based One-Time Password) utility built with React, TypeScript, and Vite. Generate TOTP codes in real time, view upcoming and previous codes, and verify whether a code existed within a given period. Designed for developers who need TOTP for authentication, testing, or auditing.

## Features

- **Real-time TOTP generation** — 6-digit codes with 30-second countdown timer and circular progress indicator
- **Timeline view** — Browse past and upcoming TOTP codes side by side
- **History checker** — Verify if a specific TOTP code existed within a configurable period (1–7 days)
- **Copy to clipboard** — One-click copy of the current TOTP code
- **Input validation** — Invalid secret keys are caught and surfaced immediately
- **Client-side only** — No server required; all computation runs in the browser

## Tech Stack

| Layer       | Technology                                          |
| ----------- | --------------------------------------------------- |
| Framework   | [React 19](https://react.dev)                      |
| Build       | [Vite 8](https://vite.dev)                          |
| Language    | [TypeScript 6](https://www.typescriptlang.org)       |
| Styling     | [Tailwind CSS v4](https://tailwindcss.com)          |
| UI          | [shadcn/ui](https://ui.shadcn.com)                  |
| Lint/Format | [Biome](https://biomejs.dev)                        |
| TOTP        | [totp-generator](https://www.npmjs.com/package/totp-generator) |

## Getting Started

### Prerequisites

- Node.js ≥ 20
- npm ≥ 9

### Installation

```bash
git clone https://github.com/zthiagovalle/totp-project-web.git
cd totp-project-web
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Available Scripts

| Command           | Description                        |
| ----------------- | ---------------------------------- |
| `npm run dev`     | Start the development server      |
| `npm run build`   | Create a production build          |
| `npm run preview` | Preview the production build       |
| `npm run lint`    | Run Biome linter                   |
| `npm run format`  | Format code with Biome (write)     |
| `npm run check`   | Run full Biome check (lint + format)|

## Project Structure

```
src/
├── main.tsx                        # Entry point
├── crypto-browser.ts               # WebCrypto polyfill (Vite alias for node:crypto)
├── app/
│   ├── app.tsx                     # Root component — tabs, state, lazy loading
│   └── globals.css                 # Tailwind v4 + shadcn CSS variables
├── components/
│   └── ui/                         # shadcn/ui components (auto-generated, do not edit)
├── features/
│   ├── code-generator/
│   │   ├── code-generator.tsx       # TOTP code display + secret key input
│   │   ├── code-timeline.tsx       # Latest + upcoming code lists container
│   │   └── code-list.tsx           # Reusable TOTP code list
│   └── history-checker/
│       └── history-checker.tsx      # TOTP history checker form + result
├── hooks/
│   ├── use-totp.ts                 # Current TOTP code + countdown timer
│   └── use-totp-timeline.ts        # Past/future TOTP code lists
├── lib/
│   ├── utils.ts                    # cn() utility (shadcn)
│   ├── generate-totp-code.ts       # TOTP generation logic
│   └── check-if-totp-existed.ts    # History lookup logic
└── types/
    └── index.ts                    # Shared TypeScript interfaces
```

## How It Works

### Code Generator

Enter a Base32 secret key (up to 32 characters) and get a live 6-digit TOTP code. The circular progress ring and linear bar count down the 30-second validity window. When time runs out, a new code is generated automatically.

### Timeline

After a code is generated, the timeline shows **5 past** and **5 upcoming** codes with their start/end timestamps, letting you inspect the rotation of codes over time.

### History Checker

Provide a secret key, a TOTP code, and a time window (1–7 days). The checker brute-forces every 30-second step within that range and reports the exact date and time window in which the code was valid, or confirms it was not found.

## Author

**Thiago Valle** — [LinkedIn](https://www.linkedin.com/in/zthiagovalle/) · [GitHub](https://github.com/zthiagovalle)
