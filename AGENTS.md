# AGENTS.md — Memorama Master

Coding rules for AI agents working on this Next.js App Router project.
Enforce these rules on every file you touch. Do not negotiate exceptions.

---

## Project Stack

- **Framework:** Next.js 14+ with App Router
- **Styling:** Tailwind CSS v3 — design tokens defined in `tailwind.config.ts`
- **Icons:** Material Symbols Outlined via `components/ui/Icon.tsx`
- **State:** React Context + `useReducer` (no external state library)
- **Language:** TypeScript strict mode

---

## Layer Rules — The Non-Negotiable Hierarchy

```
lib/game/          ← pure logic, zero React
contexts/          ← state + dispatch, zero JSX
hooks/             ← bridge between context and components
components/ui/     ← atoms, zero business logic
components/layout/ ← chrome (AppShell, TopAppBar, Footer)
components/shared/ ← cross-screen molecules
components/home|game|victory|game-over/  ← feature components
app/**/page.tsx    ← containers only, zero logic
```

Each layer may only import from layers **below** it in this list.
A `page.tsx` may not import from `contexts/` directly — use hooks.
A `components/ui/` file may never import from `components/game/`.

---

## Layer 0 — `lib/game/` (Pure Business Logic)

**Allowed:** TypeScript types, interfaces, pure functions, constants, the game reducer.  
**Forbidden:** Any React import. Any JSX. Any side effects. Any DOM access.

```
lib/game/
  types.ts       ← CardState, GameStatus, GameState interfaces
  constants.ts   ← CARD_SYMBOLS[], GRID_SIZE, TIME_LIMIT_SECONDS
  reducer.ts     ← pure (state, action) => state  — no useReducer here
  utils.ts       ← shuffle(), checkMatch(), formatTime() — pure functions only
```

Rules:
- `reducer.ts` must be a plain function exported as `gameReducer`. No hooks.
- Every function in `utils.ts` must be unit-testable with no mocking.
- `types.ts` is the single source of truth for all shared types. Never redefine a type elsewhere.

---

## Layer 1 — `contexts/` (State Container)

**Allowed:** `useReducer`, `useEffect` for the game timer, `createContext`, `useContext`.  
**Forbidden:** JSX elements. Any styling. Any presentation logic. Direct DOM manipulation.

```
contexts/
  GameContext.tsx   ← GameProvider component + useGame hook
```

Rules:
- `GameContext.tsx` exports exactly two things: `GameProvider` and `useGame`.
- `GameProvider` wraps children in the context — it renders nothing except `{children}`.
- The timer `setInterval` lives here and dispatches `TICK` actions. Nowhere else.
- `useGame` throws if used outside `GameProvider`. Add the guard.
- No derived UI state (like "which CSS class to apply") is computed in context. That belongs in components.

---

## Layer 2 — `hooks/` (Context Bridge)

**Allowed:** Custom hooks that consume context and return typed, ready-to-use values.  
**Forbidden:** JSX. State initialization. Any logic that belongs in the reducer.

```
hooks/
  useGameTimer.ts    ← returns { elapsed, isRunning }
  useMemoryCard.ts   ← returns { isFlipped, isMatched, handleFlip }
  useHighScores.ts   ← returns { scores, saveScore } (localStorage)
```

Rules:
- Hooks never return raw context — they return the specific slice a component needs.
- Hooks are the only layer that calls `useGame()`.
- A hook may call multiple context methods but never exposes `dispatch` directly to components.

---

## Layer 3 — `components/ui/` (Atoms)

These four files already exist. Rules for modifying them:

**Allowed:** Tailwind classes, prop-driven variants, `className` passthrough, `forwardRef`.  
**Forbidden:** `useGame`, `useRouter`, `fetch`, `localStorage`. Any business logic. Any hardcoded content strings.

```
components/ui/
  Icon.tsx     ← Material Symbol wrapper. Props: name, fill, weight, size.
  Button.tsx   ← variants: primary|secondary|outline|ghost|error. sizes: sm|md|lg|xl.
  Card.tsx     ← variants: default|container|dim|glass|lowest|primary-container.
  Modal.tsx    ← variants: default|success|failure. Controls body overflow on mount.
```

Rules:
- Atoms are **fully controlled** — they render exactly what props say.
- Never add a `useState` to an atom. If it needs internal state it is no longer an atom.
- Every atom must accept and spread `...rest` props (or equivalent) so callers can add `data-testid`, `aria-*`, etc.
- Never import one atom from another except `Button → Icon` (already established).

---

## Layer 4 — `components/layout/` (App Chrome)

**Allowed:** Composition of atoms. Routing links. Theme-aware classes.  
**Forbidden:** Game state. `useGame`. Any feature-specific logic.

```
components/layout/
  TopAppBar.tsx    ← logo + NavLinks + rightSlot: ReactNode
  NavLinks.tsx     ← "How to Play" + "High Scores" anchor tags
  Footer.tsx       ← BrandBlock + FooterLinks
  AppShell.tsx     ← TopAppBar + <main> + Footer wrapper
```

Rules:
- `TopAppBar` accepts a `rightSlot: ReactNode` prop. It never hard-codes what goes there.
- `AppShell` accepts `header: ReactNode` (defaults to `<TopAppBar rightSlot={...} />`) and `children`.
- `Footer` has no props other than `className`. It is always identical across pages.
- No `useGame`, no `useRouter` inside layout components. Navigation is caller's responsibility.

---

## Layer 5 — `components/shared/` (Cross-Screen Molecules)

Molecules composed of atoms that appear on more than one screen.

```
components/shared/
  StatCard.tsx    ← Icon + label + value. Used on Victory and GameOver.
  StatsGrid.tsx   ← 2-column grid of two StatCards.
```

Rules:
- `StatCard` props: `icon: string`, `label: string`, `value: string | number`, `iconFill?: boolean`.
- `StatsGrid` props: `timeValue: string`, `movesValue: string | number`.
- No game-state imports. Values are passed as plain props.

---

## Layer 6 — Feature Components

### `components/home/`

```
FloatingIcon.tsx          ← Icon inside animated container (float keyframe)
HeroSection.tsx           ← FloatingIcon + h1 + subtitle paragraph
StatItem.tsx              ← label + value (e.g. "LEVELS" / "12")
StatsRow.tsx              ← flex row of three StatItems
DecorativeBackground.tsx  ← aria-hidden blobs + ghost card grid
```

Rules:
- `HeroSection` accepts no props. Content is static and defined inside it.
- `StatItem` props: `label: string`, `value: string`.
- `DecorativeBackground` must have `aria-hidden="true"` and `pointer-events-none`.

---

### `components/game/`

```
StatPill.tsx        ← Icon + value string in rounded badge (for game header)
CardBack.tsx        ← pattern-bg indigo face (no props except className)
MatchBadge.tsx      ← green checkmark overlay (shown when isMatched)
CardFront.tsx       ← white face with Icon + optional MatchBadge
MemoryCard.tsx      ← flip wrapper: CardBack / CardFront via isFlipped prop
GameBoard.tsx       ← 4×4 grid of MemoryCards
ScoreRow.tsx        ← rank + playerName + score string
ScoreboardCard.tsx  ← Card with ScoreRow list
ProTipCard.tsx      ← Card with lightbulb Icon + tip string
GameSidebar.tsx     ← ScoreboardCard + ProTipCard + Button (new game)
```

Rules:
- `MemoryCard` props: `id`, `symbol`, `isFlipped`, `isMatched`, `onClick`. It holds zero state.
- `MemoryCard` calls `onClick(id)` — it never calls `dispatch` directly.
- `GameBoard` receives `cards: CardState[]`, `onCardClick: (id: string) => void`. No context.
- `GameSidebar` receives `scores`, `tip`, `onNewGame`. No context.
- Flip CSS (`perspective`, `preserve-3d`, `backface-hidden`, `rotateY`) lives in `globals.css` or a Tailwind plugin — not inline styles.

---

### `components/victory/`

```
ConfettiCanvas.tsx       ← canvas + requestAnimationFrame (client component)
TrophyIllustration.tsx   ← img with bounce animation + glow div
RecordBadge.tsx          ← pulsing pill with stars Icon + "NUEVO RÉCORD"
VictoryActions.tsx       ← Button (play again) + Button (high scores) + ShareButton
VictoryCard.tsx          ← Card composing all of the above + StatsGrid
```

Rules:
- `ConfettiCanvas` must be `"use client"` and handle its own resize listener cleanup in `useEffect`.
- `VictoryCard` props: `time: string`, `moves: number`, `isNewRecord: boolean`, `onPlayAgain`, `onHighScores`, `onShare`.
- `RecordBadge` only renders when `isNewRecord` is true — the parent controls visibility.

---

### `components/game-over/`

```
FloatingCardsBackground.tsx  ← aria-hidden parallax decorative cards
FailureIcon.tsx              ← timer_off Icon in circle + sentiment_dissatisfied badge
GameOverActions.tsx          ← Button (try again) + Button (go home)
ProTip.tsx                   ← tertiary-tinted box + lightbulb Icon + tip text
GameOverCard.tsx             ← glass Card composing all of the above + StatsGrid
```

Rules:
- `FloatingCardsBackground` must have `aria-hidden="true"` and `pointer-events-none`.
- `GameOverCard` props: `time: string`, `moves: number`, `tip: string`, `onTryAgain`, `onGoHome`.
- `ProTip` props: `text: string`. No hardcoded strings inside the component.

---

## Layer 7 — `app/**/page.tsx` (Containers)

Pages are **pure composition**. They contain no logic, no state, no event handlers.

**Allowed:** Importing components and hooks. Wiring props. `<Suspense>` boundaries.  
**Forbidden:** `useState`, `useReducer`, `useEffect`, `fetch`, `localStorage`, business logic of any kind, inline styles, Tailwind classes other than layout utilities (`flex`, `min-h-screen`).

```tsx
// ✅ Correct page
export default function VictoryPage() {
  return (
    <AppShell>
      <ConfettiCanvas />
      <VictoryCard time="02:14" moves={12} isNewRecord onPlayAgain={...} ... />
    </AppShell>
  );
}

// ❌ Wrong — logic in a page
export default function VictoryPage() {
  const [time, setTime] = useState("00:00"); // FORBIDDEN
  return <div className="bg-surface p-8 rounded-xl ..."> // FORBIDDEN (styling)
```

### Page → Component wiring

Pages read from hooks, then pass values down as props:

```tsx
// app/game/page.tsx
export default function GamePage() {
  const { cards, onCardClick, scores, onNewGame } = useGame();
  return (
    <AppShell header={<GameAppBar />}>
      <GameBoard cards={cards} onCardClick={onCardClick} />
      <GameSidebar scores={scores} onNewGame={onNewGame} tip={CURRENT_TIP} />
    </AppShell>
  );
}
```

---

## General Rules (All Layers)

### Naming
- Components: `PascalCase` — one component per file, filename matches component name.
- Hooks: `camelCase` prefixed with `use` — file matches hook name.
- Pure functions and types: `camelCase` / `PascalCase` in `lib/game/`.
- Never name a file `index.ts` — use the actual name so imports are traceable.

### TypeScript
- No `any`. No `as SomeType` casts except when bridging external APIs.
- All component props use a named `interface`, not an inline type.
- Export the props interface alongside the component: `export interface StatCardProps { ... }`.

### Styling
- Tailwind only. No CSS Modules. No inline `style={{}}` except for CSS custom properties and `font-variation-settings` (Material Symbols requires it).
- Design token classes (`text-primary`, `bg-surface-container`, etc.) must resolve to values in `tailwind.config.ts`. Never hardcode hex colors in JSX.
- Animation keyframes (`float`, `bounce-slow`, confetti) go in `app/globals.css`. Not in components.

### Client vs Server Components
- Default to **Server Components** (no `"use client"` directive).
- Add `"use client"` only when the component uses: `useState`, `useEffect`, `useContext`, browser APIs, or event handlers.
- `ConfettiCanvas`, `FloatingCardsBackground`, `MemoryCard`, `GameBoard`, `GameContext` are always client components.
- `Footer`, `NavLinks`, `StatCard`, `StatsGrid`, `RecordBadge` should remain server components.

### Semantic HTML
- Use the correct element for the job. Never use `<div>` or `<span>` when a semantic element exists.
- Required mappings:
  - Page header/nav bar → `<header>`
  - Primary page content → `<main>` (one per page)
  - Secondary/auxiliary content (sidebar, tips, scores) → `<aside>`
  - Groups of navigation links → `<nav>`
  - Standalone content sections with a heading → `<section>`
  - Footer → `<footer>`
  - Leaderboard and score lists → `<ol>` (ordered) with `<li>` items
  - Pro tip text → `<p>` inside the tip container; the tip label ("Pro Tip:") → `<strong>`
  - Game stats (time, moves) → `<dl>` / `<dt>` / `<dd>` pairs inside `StatCard`
  - Decorative backgrounds and icon-only visuals → `aria-hidden="true"` on the wrapper
  - Icon-only buttons → `aria-label` describing the action, not the icon name
- Heading hierarchy must be logical and unbroken per page (`h1` → `h2` → `h3`). Each page has exactly one `<h1>`.
- Interactive elements (`<button>`, `<a>`) must never be simulated with `<div onClick>`.
- Use `<a>` for navigation (changes the URL), `<button>` for actions (does not navigate).
- Form inputs, if any, must have an associated `<label>` — never rely on `placeholder` alone.

### Forbidden Patterns
- No prop drilling beyond two levels — use a hook instead.
- No `useEffect` for derived state — compute it inline or in a hook.
- No `setTimeout` / `setInterval` outside `GameContext`.
- No `document.*` or `window.*` outside `useEffect` or event handlers.
- No hardcoded player names, tips, or copy strings inside components — pass as props or define in `lib/game/constants.ts`.
