# Ahmed OS Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a fast, bilingual, Ubuntu-inspired portfolio for Ahmed Iheb Ayed that is fully testable locally before any GitHub or Vercel publishing.

**Architecture:** A Vite + React + TypeScript single-page app uses typed English/French content, a reducer-driven desktop/window state model, a fixed safe terminal command registry, and a responsive shell that switches from draggable desktop windows to full-screen mobile apps. Static assets and the production build are served without a backend.

**Tech Stack:** Vite, React, TypeScript, Vitest, React Testing Library, Playwright, CSS, inline SVG/CSS icons.

## Global Constraints

- English is the source and default language; French mirrors it and missing French leaves fall back to English.
- The approved experience is an authentic, playful Ubuntu-inspired desktop with a guided welcome window after boot.
- No database, authentication, CMS, analytics, contact backend, arbitrary shell execution, or invented project links.
- Desktop windows support focus, drag, resize, minimize, maximize/restore, close, and bounds normalization.
- Narrow screens use a single full-screen app mode with a compact bottom launcher.
- The CV must remain downloadable as a static asset.
- Respect reduced motion, keyboard navigation, visible focus, semantic HTML, and touch target sizes.
- Run typecheck, lint, unit/component tests, production build, Playwright tests, and local browser acceptance before publishing.

---

### Task 1: Scaffold the project and test harness

**Files:**
- Create: `package.json`
- Create: `index.html`
- Create: `tsconfig.json`
- Create: `tsconfig.node.json`
- Create: `vite.config.ts`
- Create: `vitest.config.ts`
- Create: `playwright.config.ts`
- Create: `src/test/setup.ts`
- Create: `src/main.tsx`
- Create: `src/App.tsx`
- Modify: `.gitignore`

**Interfaces:**
- Produces npm scripts `dev`, `build`, `typecheck`, `lint`, `test`, `test:watch`, and `test:e2e`.
- Test files use Vitest with jsdom and `@testing-library/jest-dom`.
- Playwright starts `npm run dev -- --host 127.0.0.1` and uses `http://127.0.0.1:5173`.

- [ ] Add the strict TypeScript Vite React configuration and scripts.
- [ ] Add a minimal root render that can be replaced by the desktop shell.
- [ ] Install dependencies with `npm install` and verify the empty app builds.
- [ ] Commit `chore: scaffold vite portfolio app`.

### Task 2: Define failing core behavior tests

**Files:**
- Create: `src/core/desktop.test.ts`
- Create: `src/core/terminal.test.ts`
- Create: `src/content/content.test.ts`

**Interfaces:**
- Tests define the required APIs for `desktopReducer`, `parseCommand`, `content`, and `getLocalizedContent` before implementation.

- [ ] Test that opening an app focuses it, closing removes it, and minimizing preserves it as minimized.
- [ ] Test that `normalizeBounds` keeps a window visible in a smaller viewport.
- [ ] Test that English is the default, French is complete for the navigation labels, and a missing French leaf falls back to English.
- [ ] Test that safe terminal commands return localized output and unknown commands never execute arbitrary input.
- [ ] Run the focused tests and confirm they fail because the modules do not exist yet.

### Task 3: Implement typed content, i18n, and core state

**Files:**
- Create: `src/types.ts`
- Create: `src/content/content.ts`
- Create: `src/i18n.ts`
- Create: `src/core/desktop.ts`
- Create: `src/core/terminal.ts`
- Create: `src/core/persistence.ts`
- Test: `src/core/desktop.test.ts`
- Test: `src/core/terminal.test.ts`
- Test: `src/content/content.test.ts`

**Interfaces:**
- `Locale = 'en' | 'fr'`.
- `AppId = 'about' | 'experience' | 'projects' | 'skills' | 'terminal' | 'cv' | 'contact' | 'settings'`.
- `getLocalizedContent(locale: Locale): LocalizedContent`.
- `desktopReducer(state: DesktopState, action: DesktopAction): DesktopState`.
- `normalizeBounds(bounds: WindowBounds, viewport: Viewport): WindowBounds`.
- `parseCommand(input: string, locale: Locale): TerminalResult`.
- `readPreferences(storage: StorageLike): Preferences` and `writePreferences(storage: StorageLike, preferences: Preferences): void`.

- [ ] Add the CV-derived English and French content objects with typed structural parity.
- [ ] Implement safe localization fallback and date/document language helpers.
- [ ] Implement reducer actions for boot, app open/focus/close, minimize, maximize/restore, move, resize, mobile mode, and language.
- [ ] Implement deterministic terminal commands and localized unknown-command output.
- [ ] Implement versioned preference validation for language, reduced motion, and boot completion.
- [ ] Run the focused tests and confirm they pass.
- [ ] Commit `feat: add typed bilingual portfolio state`.

### Task 4: Build the Ubuntu shell and window manager

**Files:**
- Create: `src/components/BootScreen.tsx`
- Create: `src/components/TopBar.tsx`
- Create: `src/components/Dock.tsx`
- Create: `src/components/Desktop.tsx`
- Create: `src/components/Window.tsx`
- Create: `src/components/AppIcon.tsx`
- Create: `src/components/desktop.css`
- Modify: `src/App.tsx`

**Interfaces:**
- `Desktop` receives `state: DesktopState`, `dispatch: Dispatch<DesktopAction>`, `locale`, `content`, and `reducedMotion`.
- `Window` receives `appId`, `windowState`, app metadata, and shell callbacks.
- Apps call `openApp(appId)`, `closeApp(appId)`, `setLanguage(locale)`, and `setBootComplete()` through explicit props.

- [ ] Implement the boot overlay with a skip action and reduced-motion bypass.
- [ ] Implement the wallpaper, translucent top bar, availability indicator, desktop shortcuts, dock, and responsive bottom launcher.
- [ ] Implement controlled window focus and z-order from reducer state.
- [ ] Implement pointer dragging and bottom-right resizing with pointer capture and reducer actions.
- [ ] Implement title-bar minimize, maximize/restore, and close controls with labels and keyboard support.
- [ ] Implement mobile full-screen app mode and safe viewport recalculation.
- [ ] Add component tests for app opening, title-bar controls, and keyboard activation.
- [ ] Commit `feat: add responsive ubuntu desktop shell`.

### Task 5: Implement portfolio applications

**Files:**
- Create: `src/components/apps/AboutApp.tsx`
- Create: `src/components/apps/ExperienceApp.tsx`
- Create: `src/components/apps/ProjectsApp.tsx`
- Create: `src/components/apps/SkillsApp.tsx`
- Create: `src/components/apps/TerminalApp.tsx`
- Create: `src/components/apps/CvApp.tsx`
- Create: `src/components/apps/ContactApp.tsx`
- Create: `src/components/apps/SettingsApp.tsx`
- Create: `src/components/apps/apps.css`
- Modify: `src/App.tsx`

**Interfaces:**
- Every app accepts `content: LocalizedContent` and only the shell callbacks it needs.
- `TerminalApp` uses `parseCommand` and keeps command history local to the open window.

- [ ] Build the Welcome app with real summary, availability, metrics, Projects/CV actions, and terminal status panel.
- [ ] Build Experience with five CV roles and technology tags.
- [ ] Build Projects with four CV case studies, featured ProjectFlow + OpsPlatform first, filters, metrics, and tags.
- [ ] Build Skills as categorized system-monitor cards without invented proficiency percentages.
- [ ] Build Terminal with safe commands, history, input, keyboard handling, and localized output.
- [ ] Build CV viewer/download fallback using the static PDF.
- [ ] Build Contact with `mailto:`, `tel:`, LinkedIn, location, and no form backend.
- [ ] Build Settings with language, reduced motion, and replay boot actions.
- [ ] Add component tests for language switching, terminal output, contact links, and CV link.
- [ ] Commit `feat: add bilingual portfolio applications`.

### Task 6: Add visual system, accessibility, metadata, and assets

**Files:**
- Create: `src/styles.css`
- Create: `public/ahmed-iheb-ayed-cv.pdf`
- Create: `public/favicon.svg`
- Create: `public/robots.txt`
- Create: `public/site.webmanifest`
- Modify: `index.html`
- Modify: `src/main.tsx`

**Interfaces:**
- No runtime network assets are required for the shell or decorative visuals.
- The production PDF URL is `/ahmed-iheb-ayed-cv.pdf`.

- [ ] Add responsive CSS tokens, original aubergine/orange wallpaper, glass effects, window chrome, app cards, and responsive breakpoints.
- [ ] Add semantic landmarks, focus-visible styling, labels, document language updates, reduced-motion rules, and 44px touch targets.
- [ ] Add title, description, Open Graph basics, theme color, favicon, manifest, and robots metadata.
- [ ] Copy the supplied CV PDF into `public/`.
- [ ] Run typecheck, lint, unit tests, and production build.
- [ ] Commit `feat: polish accessible bilingual visual system`.

### Task 7: Add end-to-end verification and local acceptance build

**Files:**
- Create: `e2e/portfolio.spec.ts`
- Modify: `playwright.config.ts`
- Modify: `package.json`

**Interfaces:**
- Playwright tests cover desktop Chromium and a mobile device profile.
- `npm run test:e2e` runs against the local dev server.

- [ ] Test boot to Welcome, Skip, dock app opening, window close, French switching, terminal commands, CV link, Contact links, and mobile full-screen mode.
- [ ] Run Playwright and fix behavior or selectors until it passes.
- [ ] Run `npm run typecheck`, `npm run lint`, `npm test -- --run`, `npm run build`, and `npm run test:e2e` together as the release gate.
- [ ] Start the production-like local server and provide its URL for Ahmed's manual test.
- [ ] Do not create a GitHub repository, push commits, or deploy to Vercel until Ahmed explicitly approves the local build.
- [ ] Commit `test: verify local portfolio flows`.

## Execution Notes

- Use test-first red/green/refactor cycles for behavior code. Configuration and static content may be added as setup.
- Keep all work in `/Users/macbook/Desktop/Portfolio`; do not modify the unrelated `Internship4thYear` repository.
- Use `apply_patch` for source edits. Use normal package-manager commands for dependency installation and test/build output.
