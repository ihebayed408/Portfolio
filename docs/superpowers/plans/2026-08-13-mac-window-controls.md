# Mac Window Controls Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Replace duplicate Windows-style title-bar actions with functional Mac traffic lights and make the Terminal input focus when its window body is clicked.

**Architecture:** Reuse the existing reducer actions in `src/core/desktop.ts`. `Window.tsx` owns the title-bar controls and window-level focus behavior; the terminal app remains responsible for rendering and accepting command input. Playwright covers the browser-visible interactions.

**Tech Stack:** React, TypeScript, Vite, Playwright, Vitest.

## Global Constraints

- Preserve the existing reducer-driven window state and app registry.
- Keep English as the default and localized accessible labels intact.
- Do not add dependencies or execute operating-system commands.
- Preserve responsive mobile full-screen behavior.

---

### Task 1: Add browser regression coverage

**Files:**
- Modify: `e2e/portfolio.spec.ts`

**Interfaces:**
- Consumes: Existing boot, dock, and terminal selectors.
- Produces: Regression coverage for traffic-light actions and Terminal body focus.

- [ ] **Step 1: Write failing tests**

Add a desktop-only test that clicks `.traffic-close`, reopens Terminal from the visible dock, clicks `.traffic-minimize`, restores it from the dock, and toggles `.traffic-maximize` twice. Add a cross-device test that blurs `#terminal-input`, clicks `.terminal-history`, and expects the input to be focused.

- [ ] **Step 2: Run the focused browser tests**

Run: `npm run test:e2e -- --project=chromium --project=mobile`

Expected: FAIL because the traffic lights are spans and clicking Terminal content does not focus the input.

### Task 2: Implement Mac traffic lights and Terminal focus

**Files:**
- Modify: `src/components/Window.tsx`
- Modify: `src/styles.css`

**Interfaces:**
- Consumes: `DesktopAction` actions and localized shell labels from `LocalizedContent`.
- Produces: Real `.traffic-close`, `.traffic-minimize`, and `.traffic-maximize` buttons plus window-level Terminal focus behavior.

- [ ] **Step 1: Render functional traffic-light buttons**

Replace decorative traffic-light spans and the `.window-actions` group with three `type="button"` controls. Stop pointer propagation so clicking a control does not start dragging. Dispatch `close-app`, `minimize-app`, and `toggle-maximize` respectively.

- [ ] **Step 2: Focus Terminal input from window clicks**

On window pointer-down, keep dispatching `focus-app`; when the app is Terminal and the pointer target is not a button, input, link, textarea, or select, focus `#terminal-input` on the next animation frame.

- [ ] **Step 3: Style the controls**

Style the traffic-light buttons as circular controls with hover and focus-visible states. Remove stale `.window-actions` and mobile hiding rules. Keep title-bar grid geometry unchanged.

- [ ] **Step 4: Run focused browser tests**

Run: `npm run test:e2e -- --project=chromium --project=mobile`

Expected: PASS for traffic-light behavior and Terminal body focus.

### Task 3: Verify the complete change

**Files:**
- Test: `src/core/*.test.ts`, `src/content/content.test.ts`, `e2e/portfolio.spec.ts`

- [ ] **Step 1: Run unit tests**

Run: `npm test -- --run`

- [ ] **Step 2: Run typecheck and production build**

Run: `npm run typecheck && npm run build`

- [ ] **Step 3: Check formatting and worktree**

Run: `git diff --check && git status --short`

- [ ] **Step 4: Commit the implementation**

Run: `git add e2e/portfolio.spec.ts src/components/Window.tsx src/styles.css docs/superpowers/specs/2026-08-13-mac-window-controls-design.md docs/superpowers/plans/2026-08-13-mac-window-controls.md && git commit -m "feat: add Mac window controls"`
