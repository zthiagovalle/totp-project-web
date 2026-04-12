# TOTP Tools

A web-based TOTP (Time-based One-Time Password) utility built with React, TypeScript, and Vite. Generate TOTP codes, view upcoming and previous codes, and check if a code existed within a given period. Designed for developers who need TOTP for authentication, testing, or auditing.

## Notable Libraries and Technologies

- [React](https://react.dev/) for UI development.
- [TypeScript](https://www.typescriptlang.org/) for type safety.
- [Vite](https://vitejs.dev/) for fast development and build tooling.
- [Chakra UI](https://chakra-ui.com/) for accessible, themeable UI components.
- [totp-generator](https://www.npmjs.com/package/totp-generator) for TOTP code generation.
- [use-debounce](https://www.npmjs.com/package/use-debounce) for debounced state updates.
- [react-icons](https://react-icons.github.io/react-icons/) for iconography.
- [Biome](https://biomejs.dev/) for linting and formatting.

## Project Structure

```
biome.json
index.html
package.json
tsconfig.json
vite.config.ts
public/
src/
  crypto-browser.ts
  types.ts
  App.tsx
  main.tsx
  features/
    TotpCodeGenerator.tsx
    TotpCodeList.tsx
    TotpCodeTimeline.tsx
    TotpHistoryChecker.tsx
    checkIfTotpExisted.ts
    generateTotpCode.ts
  hooks/
    useTotp.ts
    useTotpTimeline.ts
```

- **public/**: Static assets, including SVG icons.
- **src/types.ts**: Shared TypeScript interfaces and types.
- **src/crypto-browser.ts**: Browser-native crypto alias (replaces Node.js polyfills).
- **src/features/**: React components and logic for TOTP generation, timeline, and history checking.
- **src/hooks/**: Custom React hooks for TOTP code generation and timeline management.

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Production build
- `npm run preview` — Preview production build
- `npm run check` — Run Biome lint and format check
- `npm run lint` — Run Biome linter
- `npm run format` — Format code with Biome

## React Best Practices Applied

- **Code splitting**: Feature components are lazy-loaded with `React.lazy` + `Suspense`
- **Parallel async**: `useTotpTimeline` uses `Promise.all` instead of sequential awaits
- **Hoisted statics**: `periodCollection` in `TotpHistoryChecker` hoisted outside component
- **Stable keys**: Skeleton items use stable string keys instead of array indices
- **Typed props**: All components and hooks use explicit TypeScript interfaces
