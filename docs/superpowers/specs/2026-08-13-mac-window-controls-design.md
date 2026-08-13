# Mac Window Controls Design

Date: 2026-08-13  
Status: Approved for implementation

## Goal

Make every desktop window use familiar macOS traffic-light controls while preserving the existing reducer-driven window behavior.

## Behavior

- The red traffic-light button closes the active window.
- The yellow traffic-light button minimizes the active window to the dock.
- The green traffic-light button maximizes an unmaximized window and restores a maximized window.
- The separate right-side square Windows-style action buttons are removed so each title bar has one unambiguous control set.
- Controls retain localized accessible labels (`Close`, `Minimize`, `Maximize`, `Restore`) and visible keyboard focus.
- Clicking any non-control area of the Terminal window focuses its command input so keyboard entry never depends on clicking the prompt row.
- Mobile keeps its existing single-app behavior: the traffic lights remain available for close/minimize/maximize semantics only where the responsive shell currently exposes them.

## Implementation

`Window.tsx` will render the three traffic lights as real buttons and dispatch the existing `close-app`, `minimize-app`, and `toggle-maximize` actions. The right-side `.window-actions` group will be removed. CSS will style button reset, hover, focus, and pressed states without changing window geometry.

## Verification

- Add an end-to-end regression test that boots the terminal, closes it with the red button, reopens it from the dock, minimizes it with yellow, restores it from the dock, and toggles maximize/restore with green.
- Run focused tests, the full unit suite, typecheck, production build, and desktop/mobile Playwright coverage.
