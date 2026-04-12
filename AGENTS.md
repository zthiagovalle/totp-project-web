# AGENTS.md

Guia para agentes de IA ao trabalhar com o código deste repositório.

Este projeto usa **React 19 + Vite + shadcn/ui (base-nova) + Tailwind CSS v4**

## Prioridades

- **Sempre verifique as skills** antes de implementar — tarefas sem skills relevantes podem ser invalidadas
- **Execute os checks** antes de concluir: `npm run lint`, `npm run format`, `npm run build`
- **Não use workarounds** — prefira correções de causa raiz
- **Use `npm install <pacote>`** para adicionar dependências (nunca edite `package.json` manualmente sem conferir a versão)

## Comandos do projeto

```bash
npm run dev        # Servidor de desenvolvimento (Vite)
npm run build      # Build de produção
npm run lint       # Biome lint
npm run format     # Biome format --write
npm run check      # Biome check
```

- O frontend roda na porta `localhost:5173`

## Stack e skills recomendadas

| Área              | Tecnologia                | Skill sugerida                                                        |
| ----------------- | ------------------------- | --------------------------------------------------------------------- |
| Componentes React | React 19, hooks           | `vercel-react-best-practices`, `vercel-composition-patterns`          |
| UI / shadcn       | shadcn/ui, Tailwind v4    | `shadcn`, `frontend-design`                                           |
| Design / UX       | Interface, acessibilidade | `ui-ux-pro-max`, `web-design-guidelines`                              |

## Estrutura de pastas

```
src/
├── main.tsx                     # Entry point (imports globals.css, renders App)
├── crypto-browser.ts            # WebCrypto polyfill (Vite alias node:crypto)
├── app/
│   ├── app.tsx                  # Root component (tabs, state, lazy loading)
│   └── globals.css              # Tailwind v4 + shadcn CSS variables (light theme)
├── components/
│   └── ui/                      # shadcn/ui components (auto-generated, não editar)
│       ├── alert.tsx
│       ├── badge.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── progress.tsx
│       ├── select.tsx
│       ├── separator.tsx
│       ├── skeleton.tsx
│       └── tabs.tsx
├── features/
│   ├── code-generator/
│   │   ├── code-generator.tsx   # TOTP code display + secret key input
│   │   ├── code-timeline.tsx     # Latest + upcoming code lists container
│   │   └── code-list.tsx        # Reusable TOTP code list
│   └── history-checker/
│       └── history-checker.tsx   # TOTP history checker form + result
├── hooks/
│   ├── use-totp.ts              # Current TOTP code + countdown timer
│   └── use-totp-timeline.ts     # Past/future TOTP code lists
├── lib/
│   ├── utils.ts                 # cn() utility (shadcn)
│   ├── generate-totp-code.ts   # TOTP generation logic
│   └── check-if-totp-existed.ts # History lookup logic
└── types/
    └── index.ts                 # All shared TypeScript interfaces
```

### Convenções de estrutura

- **`app/`** — Componentes raiz e globals.css. `app.tsx` é o entry component.
- **`components/ui/`** — Componentes shadcn/ui gerados pelo CLI. **Não editar manualmente** — use `npx shadcn@latest add <componente>` para adicionar ou atualizar.
- **`features/`** — Feature modules por domínio (kebab-case para pastas e arquivos). Cada feature é auto-contida: componentes, hooks, lógica de negócio.
- **`hooks/`** — Custom React hooks separados por feature.
- **`lib/`** — Funções utilitárias puras e `utils.ts` do shadcn.
- **`types/`** — Tipos TypeScript centralizados (interfaces compartilhadas).

## Regras de componentes React

1. **Componentes funcionais** — sem class components, sem `React.FC`
2. **Props tipadas** — tipar diretamente na função
3. **Tratar estados** — loading, error e empty
4. **kebab-case** para nomes de arquivos (ex: `code-generator.tsx`)
5. **Composição** — preferir compound components a muitas props booleanas
6. **Import aliases** — usar `@/` para imports (ex: `@/components/ui/button`)
7. **Tailwind/semantic tokens** — usar `bg-primary`, `text-muted-foreground`, etc. Nunca cores hardcoded
8. **shadcn components** — sempre usar os componentes de `@/components/ui/` ao invés de markup customizado

## Git

- **Não execute** `git restore`, `git reset`, `git clean` ou comandos destrutivos **sem permissão explícita do usuário**

## Anti-padrões

1. Pular ativação de skill
2. Ativar apenas uma skill quando o código toca vários domínios
3. Esquecer verificação antes de marcar tarefa concluída
4. Executar comandos git destrutivos sem permissão do usuário
5. Editar componentes em `components/ui/` manualmente (use CLI)
6. Usar cores hardcoded no Tailwind (use semantic tokens)