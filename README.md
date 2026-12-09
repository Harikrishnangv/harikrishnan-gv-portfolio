# Harikrishnan G V — Digital Engineering Portfolio (Angular + Tailwind CSS)

Enterprise-architected personal engineering portfolio for **Harikrishnan G V** (`Java Backend Developer | Software Engineer`), built with **Angular 20 (Standalone Components, Signals, `OnPush`, Lazy Routes, Reactive Forms)** and **Tailwind CSS v4**.

## Architecture & Engineering Standards

- **Feature-Driven Module Boundaries**:
  - `src/app/core/`: Singleton `root` services (`ThemeService`, `CommandCenterService`, `ScrollService`, `ResumeService`), `InjectionToken` runtime config (`PORTFOLIO_CONFIG`), strict `readonly` domain models, and typed data stores.
  - `src/app/shared/`: Pure reusable UI components (`WordmarkComponent`, `BadgeComponent`, `SectionHeadingComponent`, `CodeBlockComponent`, `CommandPaletteComponent`, `ResumeModalComponent`), XSS-safe `HighlightMatchPipe`, and outside-zone directives (`RevealOnScrollDirective`, `SpotlightSurfaceDirective`).
  - `src/app/layout/`: Sticky glass `HeaderComponent` (with `NgZone.runOutsideAngular` scroll progress indicator) and `FooterComponent`.
  - `src/app/features/`: Lazy-loaded feature routes (`HomePage`, `ProjectDetailPage`, `NotFoundPage`) and cohesive section components.
- **Zero-Zone-Thrash Motion & Interactivity**: Scroll progress, hero parallax, `IntersectionObserver` reveals, and pointer-tracking radial spotlight glow run outside `NgZone` with `DestroyRef` cleanup and full `prefers-reduced-motion` support.
- **Signals & Built-in Control Flow**: Modern Angular `signal()`, `computed()`, `linkedSignal()`, `input()`, `@if`, and `@for` with `track`.

## Scripts

```bash
npm start            # Start Angular dev server at http://localhost:4200
npm run typecheck    # Strict TypeScript check
npm run lint         # Angular ESLint (TS + HTML templates + accessibility)
npm run format:check # Prettier formatting verification
npm run test         # Vitest + Angular TestBed unit/integration suite
npm run test:e2e     # Playwright E2E suite (Desktop Chrome + Mobile Pixel 7)
npm run build        # Production Angular build -> dist/hgv-portfolio
```

## Vercel Deployment

1. Push to GitHub.
2. Import repository in Vercel (Build Command: `npm run build`, Output Directory: `dist/hgv-portfolio/browser`).
3. Configure `contactEndpoint` in `src/environments/environment.ts` when connecting a live email service.
4. `vercel.json` handles SPA route rewrites and security headers.
