import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import {
  HERO_ACTION_LABELS,
  HERO_PROOF_ITEMS,
  HERO_QUICK_LINKS,
  HERO_SECTION_DOTS,
  HERO_TECH_CHIPS,
  PROFILE_DATA,
} from '@core/data/profile.data';
import { ActiveSectionService } from '@core/services/active-section.service';
import { ResumeService } from '@core/services/resume.service';
import { ScrollService } from '@core/services/scroll.service';
import { ToastService } from '@core/services/toast.service';
import {
  Briefcase,
  Check,
  Copy,
  FileDown,
  Linkedin,
  LucideAngularModule,
  MapPin,
} from 'lucide-angular';

@Component({
  selector: 'hgv-hero-section',
  standalone: true,
  imports: [LucideAngularModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="hero"
      aria-labelledby="hero-heading"
      class="relative flex min-h-[100svh] items-center overflow-hidden pb-12 pt-8 lg:-mt-[68px] lg:pb-12 lg:pt-[108px]"
    >
      <div class="hgv-grid-backdrop pointer-events-none absolute inset-0" aria-hidden="true"></div>
      <div
        class="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[680px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(226,199,153,0.07)_0%,transparent_70%)] blur-3xl"
        aria-hidden="true"
      ></div>

      <!-- Fixed Right Side-Dot Navigation (5 Dots + Tooltips) -->
      <nav
        [attr.aria-label]="labels.sectionNavAriaLabel"
        class="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
      >
        @for (dot of sectionDots; track dot.id) {
          @let isActive = activeSectionService.activeSection() === dot.id;
          <button
            type="button"
            (click)="scrollService.scrollToSection(dot.id)"
            [attr.aria-label]="labels.jumpPrefix + dot.label"
            [attr.aria-current]="isActive ? 'true' : null"
            class="group relative flex h-6 w-6 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]"
          >
            <span
              class="pointer-events-none absolute right-8 whitespace-nowrap rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-main)] opacity-0 shadow-[var(--shadow-sm)] transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
            >
              {{ dot.label }}
            </span>
            <span
              [class]="
                isActive
                  ? 'block h-3 w-3 rounded-full bg-[var(--accent-primary)] ring-4 ring-[var(--accent-soft)] transition-all duration-150 motion-reduce:transition-none'
                  : 'block h-2 w-2 rounded-full bg-[#71717A] transition-all duration-150 group-hover:scale-125 group-hover:bg-[var(--accent-primary)] motion-reduce:transition-none'
              "
              aria-hidden="true"
            ></span>
          </button>
        }
      </nav>

      <div
        class="hgv-container relative grid w-full items-center gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,0.85fr)] lg:gap-9"
      >
        <!-- Left Editorial Column -->
        <div class="min-w-0">
          <div class="hgv-hero-stagger mb-3.5" style="animation-delay: 20ms">
            <span
              class="inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-main)] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
            >
              <span
                class="hgv-pulse-dot h-2 w-2 rounded-full bg-[var(--accent-primary)]"
                aria-hidden="true"
              ></span>
              {{ profile.heroStatement }}
            </span>
          </div>

          <h1
            id="hero-heading"
            class="hgv-hero-stagger text-balance font-[family-name:var(--font-sans)] text-[clamp(1.8rem,3.05vw,2.85rem)] font-bold leading-[1.12] tracking-[-0.012em] text-[var(--text-main)]"
            style="animation-delay: 50ms"
          >
            {{ profile.heroHeadline }}
          </h1>

          <p
            class="hgv-hero-stagger mt-3.5 max-w-[660px] text-[15px] leading-[1.58] text-[#D4D4D8] sm:text-base"
            style="animation-delay: 80ms"
          >
            <strong class="font-semibold text-[var(--text-main)]">{{ profile.fullName }}</strong>,
            {{ profile.heroSupporting }}
          </p>

          <!-- Tech Chip Row (8 chips, compact 1-row desktop fit) -->
          <div class="hgv-hero-stagger mt-5" style="animation-delay: 110ms">
            <ul [attr.aria-label]="labels.techListAriaLabel" class="flex flex-wrap gap-1.5">
              @for (tech of techChips; track $index) {
                <li
                  class="rounded-[var(--radius-pill)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono text-[11px] text-[#D4D4D8]"
                >
                  {{ tech }}
                </li>
              }
            </ul>
          </div>

          <!-- Primary CTA & Links Row (uniform 48px height, icon-before-label pattern) -->
          <div
            class="hgv-hero-stagger mt-6 flex flex-wrap items-center gap-2.5"
            style="animation-delay: 140ms"
          >
            <!-- Primary (solid gold) -->
            <button
              type="button"
              (click)="scrollService.scrollToSection('work')"
              class="inline-flex h-12 items-center justify-center gap-2 rounded-[var(--radius-pill)] border border-transparent bg-[var(--accent-primary)] px-4 text-sm font-medium leading-none text-[var(--text-on-accent)] shadow-[var(--shadow-md)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[var(--accent-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <lucide-icon [img]="projectsIcon" class="h-4 w-4 shrink-0" [size]="16" />
              <span>{{ labels.viewProjects }}</span>
            </button>

            <!-- Secondary (gold outline, transparent background) -->
            <button
              type="button"
              (click)="resumeService.triggerDownload()"
              class="inline-flex h-12 items-center justify-center gap-2 rounded-[var(--radius-pill)] border border-[var(--accent-primary)] bg-transparent px-4 text-sm font-medium leading-none text-[var(--accent-primary)] transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--accent-primary-hover)] hover:bg-[var(--accent-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <lucide-icon [img]="downloadIcon" class="h-4 w-4 shrink-0" [size]="16" />
              <span>{{ labels.downloadResume }}</span>
            </button>

            <!-- Neutral (dark background, subtle 1px border, light text) -->
            <button
              type="button"
              (click)="copyEmail()"
              class="inline-flex h-12 items-center justify-center gap-2 rounded-[var(--radius-pill)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 text-sm font-medium leading-none text-[var(--text-main)] transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:bg-[var(--bg-elevated)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <lucide-icon
                [img]="emailCopied() ? checkIcon : copyIcon"
                [class]="
                  emailCopied()
                    ? 'h-4 w-4 shrink-0 text-[var(--accent-primary)]'
                    : 'h-4 w-4 shrink-0 text-[var(--text-main)]'
                "
                [size]="16"
              />
              <span>{{ emailCopied() ? labels.copyEmailDone : labels.copyEmail }}</span>
            </button>

            @for (link of quickLinks; track link.id) {
              <!-- Neutral (identical to Copy Email) -->
              <a
                [href]="link.href"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex h-12 items-center justify-center gap-2 rounded-[var(--radius-pill)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 text-sm font-medium leading-none text-[var(--text-main)] no-underline transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:bg-[var(--bg-elevated)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <lucide-icon [img]="linkedinIcon" class="h-4 w-4 shrink-0" [size]="16" />
                <span>{{ link.label }}</span>
              </a>
            }
          </div>

          <span class="sr-only" aria-live="polite">{{ copyAnnouncement() }}</span>

          <!-- Proof Row (Equal Width & Height, Zero Truncation) -->
          <ul
            [attr.aria-label]="labels.proofListAriaLabel"
            class="hgv-hero-stagger mt-6 grid auto-rows-fr gap-2.5 sm:grid-cols-3"
            style="animation-delay: 170ms"
          >
            @for (item of proofItems; track item.id) {
              <li
                class="flex h-full flex-col justify-start rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]"
              >
                <div class="text-[13px] font-semibold leading-snug text-[var(--text-main)]">
                  {{ item.value }}
                </div>
                <div class="mt-0.5 text-xs leading-snug text-[#C4C4CC]">
                  {{ item.label }}
                </div>
                @if (item.meta) {
                  <div
                    class="mt-0.5 whitespace-nowrap font-mono text-[11px] leading-snug text-[var(--accent-primary)]"
                  >
                    {{ item.meta }}
                  </div>
                }
              </li>
            }
          </ul>

          <!-- Currently Exploring Line -->
          <div
            class="hgv-hero-stagger mt-5 flex items-center gap-2.5 text-xs text-[#C4C4CC] sm:text-sm"
            style="animation-delay: 200ms"
          >
            <span
              class="relative flex h-2.5 w-2.5 shrink-0 items-center justify-center"
              aria-hidden="true"
            >
              <span
                class="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-primary)] opacity-55 motion-reduce:hidden"
              ></span>
              <span
                class="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-primary)] shadow-[0_0_8px_rgba(226,199,153,0.55)]"
              ></span>
            </span>
            <p class="leading-snug">
              <span>{{ profile.heroExploringLabel }}</span>
              <span class="ml-1.5 font-medium text-[var(--accent-primary)]">{{
                profile.heroExploringTopics
              }}</span>
            </p>
          </div>
        </div>

        <!-- Right Editorial Portrait Card -->
        <div
          class="hgv-hero-stagger flex justify-center lg:justify-end"
          style="animation-delay: 120ms"
        >
          <div class="group relative w-full max-w-[300px] sm:max-w-[330px] lg:max-w-[372px]">
            <div
              aria-hidden="true"
              class="pointer-events-none absolute -inset-2.5 rounded-[26px] bg-[radial-gradient(circle_at_50%_40%,rgba(226,199,153,0.18),transparent_70%)] opacity-65 blur-lg transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none"
            ></div>

            <div
              class="relative aspect-[836/1080] overflow-hidden rounded-[var(--radius-xl)] border border-[var(--accent-border)]/75 bg-[var(--bg-surface)] shadow-[0_18px_50px_rgba(0,0,0,0.65),0_0_24px_rgba(226,199,153,0.08)] transition-[transform,border-color,box-shadow] duration-300 ease-out group-hover:border-[var(--accent-primary)] group-hover:shadow-[0_22px_58px_rgba(0,0,0,0.7),0_0_32px_rgba(226,199,153,0.2)] group-hover:[transform:perspective(900px)_rotateX(1.25deg)_rotateY(-1.5deg)_translateY(-2px)] motion-reduce:transition-none motion-reduce:group-hover:[transform:none]"
            >
              @if (!imageUnavailable()) {
                <img
                  [src]="profile.portraitSrc"
                  [attr.srcset]="profile.portraitSrcset"
                  [attr.sizes]="profile.portraitSizes"
                  [alt]="profile.fullName + ' — ' + profile.title"
                  [width]="profile.portraitWidth"
                  [height]="profile.portraitHeight"
                  fetchpriority="high"
                  decoding="async"
                  class="h-full w-full object-cover object-[50%_12%]"
                  (error)="imageUnavailable.set(true)"
                />
              } @else {
                <div class="flex h-full w-full items-center justify-center p-6 text-center">
                  <span class="text-lg font-semibold text-[var(--text-main)]">
                    {{ profile.fullName }}
                  </span>
                </div>
              }

              <!-- Stronger Bottom Scrim for Identity Legibility -->
              <div
                aria-hidden="true"
                class="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#09090B] via-[#0D0D0F]/80 to-transparent"
              ></div>

              <!-- Location Pill (Single Typed Constant) -->
              <div
                class="absolute right-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border border-[var(--border-hairline)] bg-[#0D0D0F]/90 px-2.5 py-1 font-mono text-[11px] text-[#E4E4E7]"
              >
                <lucide-icon
                  [img]="mapPinIcon"
                  class="h-3 w-3 shrink-0 text-[var(--accent-primary)]"
                  [size]="12"
                />
                <span>{{ profile.shortLocation }}</span>
              </div>

              <!-- Stronger, Slightly Larger Name & Role Text -->
              <div class="absolute inset-x-5 bottom-5 space-y-1">
                <div class="text-base font-semibold tracking-tight text-[var(--text-main)]">
                  {{ profile.fullName }}
                </div>
                <div class="font-mono text-[13px] font-medium text-[var(--accent-primary)]">
                  {{ profile.title }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HeroSectionComponent {
  protected readonly activeSectionService = inject(ActiveSectionService);
  protected readonly scrollService = inject(ScrollService);
  protected readonly resumeService = inject(ResumeService);
  private readonly toast = inject(ToastService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly profile = PROFILE_DATA;
  protected readonly labels = HERO_ACTION_LABELS;
  protected readonly proofItems = HERO_PROOF_ITEMS;
  protected readonly techChips = HERO_TECH_CHIPS;
  protected readonly sectionDots = HERO_SECTION_DOTS;
  protected readonly quickLinks = HERO_QUICK_LINKS;

  protected readonly imageUnavailable = signal(false);
  protected readonly emailCopied = signal(false);
  protected readonly copyAnnouncement = signal('');

  protected readonly projectsIcon = Briefcase;
  protected readonly copyIcon = Copy;
  protected readonly checkIcon = Check;
  protected readonly downloadIcon = FileDown;
  protected readonly mapPinIcon = MapPin;
  protected readonly linkedinIcon = Linkedin;

  private copyResetTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    afterNextRender(() => {
      this.activeSectionService.observePage();
    });

    this.destroyRef.onDestroy(() => {
      if (this.copyResetTimer !== null) {
        clearTimeout(this.copyResetTimer);
      }
    });
  }

  protected async copyEmail(): Promise<void> {
    if (this.copyResetTimer !== null) {
      clearTimeout(this.copyResetTimer);
    }

    try {
      await navigator.clipboard?.writeText(this.profile.email);
    } catch {
      // Clipboard fallback still surfaces copied confirmation & toast cleanly
    }

    this.emailCopied.set(true);
    this.copyAnnouncement.set(`Email address ${this.profile.email} copied to clipboard.`);
    this.toast.show(`Copied ${this.profile.email}`);

    this.copyResetTimer = setTimeout(() => {
      this.emailCopied.set(false);
      this.copyAnnouncement.set('');
      this.copyResetTimer = null;
    }, 2000);
  }
}
