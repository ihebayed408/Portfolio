# Ahmed OS Portfolio Design

Date: 2026-08-13  
Status: Approved for implementation planning

## Summary

Build a public bilingual portfolio for Ahmed Iheb Ayed as an authentic, playful Ubuntu-style operating system. The site should communicate Ahmed's Cloud, DevOps, and SRE experience within the first ten seconds while rewarding exploration through desktop interactions.

The implementation will use Vite, React, and TypeScript. It will be a static site with no database or application backend. The finished project will live in a public GitHub repository named `Portfolio` and deploy to Vercel.

## Goals

- Present Ahmed as a Cloud, DevOps, and SRE engineer seeking a six-month PFE internship starting January 2027.
- Reproduce the recognizable feel of an Ubuntu desktop without copying protected assets or sacrificing usability.
- Make the complete portfolio usable on desktop, tablet, and mobile.
- Provide complete English and French versions, with English as the default.
- Load quickly, animate smoothly, remain keyboard accessible, and behave predictably.
- Make Ahmed's CV, experience, skills, projects, availability, and contact details easy to find.
- Keep deployment and maintenance simple through a static Vercel build.

## Non-goals

- The portfolio will not emulate a complete Linux kernel, filesystem, shell, or package manager.
- The initial version will not include authentication, a CMS, a database, analytics, or a contact-form backend.
- The initial version will not invent project repository or live-demo links that are absent from the CV.
- The interface will not reproduce Ubuntu trademarks or official artwork pixel for pixel. It will use original Ubuntu-inspired graphics, icons, and design tokens.

## Audience and Success Criteria

The primary audience is recruiters and engineering managers hiring for Cloud, DevOps, SRE, platform engineering, infrastructure, or solutions architecture internships.

A successful visitor experience is:

1. The site becomes useful immediately and completes a short boot transition without blocking access.
2. The Terminal opens as the primary post-boot app and gives visitors a safe, discoverable way to explore Ahmed's profile.
3. A visitor can open Projects, Experience, Skills, CV, or Contact from the dock in one action.
4. A visitor can switch between English and French without a reload.
5. A visitor can download the original CV or contact Ahmed within two actions.
6. The experience remains clear and stable on a narrow mobile viewport.

## Visual Direction

The approved concept is an authentic Ubuntu-inspired desktop with:

- A deep aubergine-to-orange original wallpaper.
- A dark translucent top bar showing Activities, the focused app, availability, language, date/time, and compact system indicators.
- A left-side dock with About, Projects, Experience, Terminal, CV, Contact, and Settings apps.
- Desktop shortcuts for Projects, the CV, and Contact.
- Light application windows with rounded corners, subtle depth, Linux-style title bars, and orange accents.
- A guided startup that opens the Terminal window after a brief boot animation; the Welcome/About app remains one command or dock click away.
- A recruiter-focused Welcome window split between a clear profile statement and a live-looking terminal summary.

The visual design will remain professional: animation supports the information hierarchy and does not delay or obscure core content.

## Information Architecture

### Welcome / About

- Ahmed Iheb Ayed.
- Cloud, DevOps, and SRE Engineer.
- Concise professional summary adapted from the CV.
- Availability for a six-month PFE internship beginning January 2027.
- Prominent actions for Projects and CV download.
- Evidence highlights such as 99.9%+ production uptime, 15+ microservices, and AWS plus Azure experience.

### Experience

Display the five CV roles in reverse chronological order:

- DevOps Engineer — Cloud Infrastructure, DrugIT.
- Product Support Analyst — Incident Response Team, Planisware.
- Software Developer Intern, Be Wireless Solutions.
- End-of-Year Study Intern — Embedded AI for Alzheimer's Detection, ISIMM.
- IT Infrastructure Intern, VTL Groupe.

Each entry includes dates, location or working mode, outcome-focused bullets, and relevant technologies.

### Projects

Display four case studies using only verified CV content:

- ProjectFlow + OpsPlatform.
- Smart Freelance and Project Matching Platform.
- CovoitUni.
- Kebaboucy.ch.

The Projects app resembles a graphical file browser. Its sidebar filters featured, all, cloud/platform, and full-stack work. Each case study includes the problem area, Ahmed's contribution, architecture or delivery highlights, and technology tags. ProjectFlow + OpsPlatform is featured first.

### Skills / System Monitor

Present skills as a system-monitor-style view rather than percentage bars. Categories are:

- Cloud, infrastructure as code, and virtualization.
- Containers, CI/CD, and DevSecOps.
- Monitoring, systems, and networking.
- Development and data.

The interface uses categorical status and experience context. It does not claim arbitrary proficiency percentages.

### Terminal

Provide a safe, deterministic command interface backed by a fixed command registry. Supported commands include:

- `help`
- `ls`
- `cd <directory>`
- `pwd`
- `cat <file>`
- `history`
- `whoami`
- `about`
- `skills`
- `experience`
- `projects`
- `contact`
- `availability`
- `clear`
- `open <app>`
- `lang en|fr`

The shell exposes a small virtual portfolio filesystem containing verified CV-derived folders and files. Unknown commands return a friendly localized message and suggest `help`. The terminal never evaluates arbitrary JavaScript or operating-system commands.

### CV

Open an in-site PDF viewer when the browser supports it and always provide a direct download action. The original supplied PDF is preserved as a public static asset with a descriptive filename.

### Contact

Show Ahmed's location, email, phone number, and LinkedIn profile from the CV. Primary actions use `mailto:`, `tel:`, and the LinkedIn URL. External links open safely with appropriate `rel` attributes. There is no form submission or backend in the initial version.

### Settings

Provide the English/French switch, animation preference, and an option to replay the boot sequence. English is selected on a first visit.

## Interaction Design

### Boot Experience

- Show a lightweight Ahmed OS boot treatment for up to 21 seconds on a first visit, then open the Terminal automatically.
- Provide an immediate Skip action.
- Open the Terminal window after boot so the visitor can immediately type, browse the virtual portfolio filesystem, or launch a graphical app with `open about`.
- Skip nonessential motion when the user requests reduced motion.
- Remember whether the visitor has completed the boot sequence; Settings can replay it.

### Window Model

Each app is registered with an app identifier, localized title, icon, default bounds, minimum size, and lazy component loader.

The desktop window manager owns:

- Open and closed state.
- Focus and z-order.
- Minimized and maximized state.
- Restored bounds.
- Dragging and resizing within the usable desktop area.

Opening an existing app focuses and restores its window instead of creating duplicates. Maximizing preserves prior bounds. Closing an app removes its transient state unless that app explicitly owns stable settings.

### Desktop Input

- Single-click dock icons to open or focus apps.
- Double-click desktop shortcuts to open apps.
- Drag title bars to move windows.
- Drag edges or corners to resize resizable windows.
- Use title-bar actions to minimize, maximize or restore, and close.
- Support keyboard focus, Enter/Space activation, Escape for menus, and documented shortcuts for common actions.
- Constrain all restored and dragged windows to a visible screen region after viewport changes.

### Mobile and Tablet

At narrow widths, the same app registry drives a single-app experience:

- Apps open full screen below the top bar.
- Dragging and free resizing are disabled.
- The dock becomes a compact bottom launcher.
- Back and close actions return to the home/app-launcher state.
- Content scrolls inside the active app without creating nested horizontal scrolling.

This is a deliberate responsive mode, not a scaled-down desktop.

## Technical Architecture

### Stack

- Vite for development and static production builds.
- React for the interactive application shell.
- TypeScript in strict mode.
- Plain modern CSS organized around design tokens and component-level styles.
- A focused drag/resize utility only if it demonstrably reduces window-manager risk; no general-purpose UI framework or animation framework.
- Vitest and React Testing Library for unit and component tests.
- Playwright for end-to-end browser coverage.

The dependency list stays intentionally small. Icons and decorative visuals use lightweight inline SVG and CSS.

### Module Boundaries

`content`
: Owns typed English and French portfolio data. It has no React or browser dependencies.

`i18n`
: Selects a language, validates persisted preference, exposes typed localized content, and falls back to English at a missing leaf.

`app-registry`
: Defines every launchable app's identity, icon, initial window constraints, and lazy component loader.

`desktop-store`
: A reducer-driven state module that owns boot, launcher, window, focus, and responsive-mode state. Components dispatch actions rather than mutating window state directly.

`window-manager`
: Renders windows from desktop state and translates pointer or keyboard interaction into reducer actions. It does not own portfolio content.

`apps`
: Contains focused About, Experience, Projects, Skills, Terminal, CV, Contact, and Settings components. Each consumes typed content and a narrow shell API.

`persistence`
: Reads and writes only versioned, non-sensitive preferences. It validates stored values and resets malformed state safely.

### Data Flow

1. Startup loads English content and validates saved language and boot preferences.
2. The responsive shell selects desktop or mobile presentation from a media-query signal.
3. User actions dispatch typed desktop actions.
4. The reducer produces the next window or shell state.
5. The window manager renders the app registry against that state.
6. Apps read localized static content and emit explicit shell commands such as `openApp`, `closeApp`, or `setLanguage`.
7. Only stable preferences are persisted; window positions reset to safe defaults on a new session.

No runtime API request is required to render the portfolio.

## Internationalization

- English is the source and default language.
- French mirrors the full English content structure.
- TypeScript enforces structural parity between language files.
- Navigation labels, app titles, terminal output, errors, dates, buttons, accessibility labels, and CV-adjacent summaries are translated.
- Technology and product names remain unchanged where translation would be incorrect.
- The selected language persists locally and updates the document language attribute.
- A missing French value falls back to the corresponding English value without breaking the app.

## Accessibility

- Use semantic headings, lists, links, buttons, and landmarks inside the visual desktop metaphor.
- Maintain logical keyboard focus when windows open, focus, minimize, and close.
- Provide visible focus indicators with sufficient contrast.
- Give icons accessible names; decorative SVGs remain hidden from assistive technology.
- Make terminal output available as readable text and announce new output without excessive interruption.
- Respect `prefers-reduced-motion` and expose an additional animation setting.
- Do not make drag gestures the only way to reach any content or action.
- Keep touch targets at least 44 by 44 CSS pixels in mobile mode.

## Performance and Stability Budgets

- Serve a static application with hashed, cacheable assets.
- Lazy-load nonessential app modules after the Welcome experience.
- Avoid background video, large wallpaper images, and layout-dependent animation.
- Animate only compositor-friendly properties such as transform and opacity.
- Target an initial compressed JavaScript payload below 200 KB unless test evidence justifies a controlled exception.
- Target a mobile Lighthouse performance score of at least 90 in the production build.
- Target Largest Contentful Paint below 2.5 seconds and Cumulative Layout Shift below 0.1 under Lighthouse mobile conditions.
- Keep normal drag, focus, and open/close interactions responsive at 60 frames per second on a modern mid-range device.

## Error Handling and Recovery

- A shell-level error boundary protects the desktop; app-level boundaries isolate lazy app failures.
- A failed lazy app shows a localized retry and close action without crashing other windows.
- Invalid app identifiers and stale window actions are ignored safely.
- Malformed or unsupported persisted preferences reset to defaults.
- Missing localized content falls back to English and remains visible.
- Window bounds are normalized after viewport changes so no window becomes unreachable.
- The CV app falls back to a direct download link if embedded PDF viewing is unavailable.
- External actions remain normal links so email, phone, LinkedIn, and CV access still work if enhanced interactions fail.

## Testing Strategy

### Unit Tests

- Desktop reducer transitions for open, focus, minimize, maximize, restore, move, resize, and close.
- Bounds normalization across desktop sizes.
- Preference validation and migration.
- English/French structural parity and English fallback.
- Terminal command parsing, localized output, and unknown-command behavior.

### Component Tests

- Dock and desktop shortcut activation.
- Window title-bar controls and keyboard behavior.
- Language switching across open apps.
- Settings changes and reduced-motion handling.
- Contact and CV fallback actions.
- Error-boundary recovery UI.

### End-to-End Tests

- First boot to Welcome app.
- Skip boot and replay boot.
- Open, focus, minimize, maximize, restore, drag, and close apps on desktop.
- Navigate core portfolio content from the dock and terminal.
- Switch to French, reload, and retain the selection.
- Download or directly open the CV asset.
- Reach Email and LinkedIn actions.
- Use the single-app mobile flow at representative phone and tablet viewports.
- Use the site with reduced motion and keyboard-only input.

### Release Verification

- Run type checking, linting, unit/component tests, production build, and end-to-end tests.
- Run Lighthouse against the production build for performance, accessibility, best practices, and SEO.
- Perform a final browser review at desktop, tablet, and mobile widths.
- Verify the deployed Vercel URL and its critical flows after deployment.

### Local User Acceptance Gate

- Complete all automated verification before publishing the repository or creating a Vercel deployment.
- Start the verified production-like site locally and provide Ahmed with the local URL.
- Keep the site available while Ahmed tests the desktop, mobile, English, French, CV, and contact flows.
- Address accepted findings and rerun the relevant automated checks.
- Create the public GitHub repository and Vercel deployment only after Ahmed explicitly approves the local build.

## Repository and Deployment

- Initialize the local project at `/Users/macbook/Desktop/Portfolio`.
- Use `main` as the default branch.
- Create a public GitHub repository named `Portfolio` under the authenticated user's account.
- Commit intentionally, excluding local companion files and generated artifacts.
- Connect the repository to Vercel.
- Configure Vercel to run the production build and publish `dist`.
- Add suitable security and cache headers without blocking required static assets.
- Treat the first successful production URL as the deployment handoff; a custom domain is outside the initial scope.

## Delivery Sequence

1. Scaffold and verify the Vite/React/TypeScript test baseline.
2. Add typed bilingual CV content and static assets.
3. Implement reducer-driven desktop state and tests.
4. Implement the shell, boot flow, top bar, dock, wallpaper, and responsive modes.
5. Implement the window manager and its interaction tests.
6. Implement apps one at a time, beginning with Welcome and Projects.
7. Complete accessibility, reduced motion, resilience, and performance work.
8. Run the full local verification suite.
9. Run local user acceptance testing and address accepted findings.
10. Obtain Ahmed's explicit approval of the local build.
11. Create and publish the GitHub repository.
12. Deploy to Vercel and verify the production experience.

## Approved Decisions

- Authentic, most-playful Ubuntu desktop direction.
- Guided startup with the Welcome window open.
- Vite, React, and TypeScript.
- Complete English and French versions; English by default.
- Direct contact actions rather than a message-form backend.
- Public GitHub repository named `Portfolio`.
- Vercel deployment.
- Desktop window interactions with a deliberate single-app mobile adaptation.
- Local testing and Ahmed's explicit approval before GitHub publication or Vercel deployment.
