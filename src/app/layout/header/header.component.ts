import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ActiveSectionService } from '@core/services/active-section.service';
import { CommandCenterService } from '@core/services/command-center.service';
import { ScrollService } from '@core/services/scroll.service';
import { WordmarkComponent } from '@shared/components/wordmark/wordmark.component';
import { ArrowUpRight, LucideAngularModule, Menu, Search, X } from 'lucide-angular';

const NAV_ITEMS = [
  { label: 'Work', target: 'work' },
  { label: 'Experience', target: 'experience' },
  { label: 'About', target: 'about' },
  { label: 'Contact', target: 'contact' },
] as const;

@Component({
  selector: 'hgv-header',
  standalone: true,
  imports: [RouterLink, LucideAngularModule, WordmarkComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="sticky top-3 z-40 px-4">
      <div
        class="mx-auto flex h-14 max-w-[1100px] items-center justify-between gap-4 rounded-[var(--radius-pill)] border border-[var(--border-hairline)] bg-[var(--bg-primary)]/80 px-4 shadow-[var(--shadow-md)] backdrop-blur-xl sm:px-5"
      >
        <a
          routerLink="/"
          class="inline-flex items-center rounded-[var(--radius-md)] py-1 no-underline transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]"
          aria-label="Harikrishnan G V Home"
        >
          <hgv-wordmark />
        </a>

        <nav aria-label="Primary navigation" class="hidden items-center gap-1 md:flex">
          @for (item of navItems; track item.target) {
            @let isCurrent = activeSectionService.activeSection() === item.target;
            <button
              type="button"
              (click)="navigateToSection(item.target)"
              [attr.aria-current]="isCurrent ? 'location' : null"
              [class]="
                'rounded-[var(--radius-pill)] px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] ' +
                (isCurrent
                  ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                  : 'text-[#C4C4CC] hover:text-[var(--text-main)]')
              "
            >
              {{ item.label }}
            </button>
          }
        </nav>

        <div class="flex items-center gap-2">
          <div class="group relative">
            <button
              type="button"
              (click)="commandService.open()"
              aria-label="Open search"
              [attr.title]="'Search (' + commandService.shortcutLabel + ')'"
              class="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-pill)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[#C4C4CC] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text-main)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] motion-reduce:transition-none"
            >
              <lucide-icon [img]="searchIcon" [size]="16" />
            </button>
            <span
              aria-hidden="true"
              class="pointer-events-none absolute right-0 top-full mt-2 whitespace-nowrap rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-main)] opacity-0 shadow-[var(--shadow-sm)] transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none"
            >
              Search ({{ commandService.shortcutLabel }})
            </span>
          </div>

          <button
            type="button"
            (click)="navigateToSection('contact')"
            class="inline-flex h-9 items-center gap-1.5 rounded-[var(--radius-pill)] bg-[var(--accent-primary)] px-4 text-xs font-semibold text-[var(--text-on-accent)] transition-transform duration-150 hover:bg-[var(--accent-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] active:scale-[0.97]"
          >
            <span>Let&apos;s Talk</span>
            <lucide-icon [img]="arrowIcon" class="h-3.5 w-3.5" [size]="14" />
          </button>

          <button
            type="button"
            (click)="mobileOpen.set(!mobileOpen())"
            [attr.aria-expanded]="mobileOpen()"
            aria-controls="mobile-navigation-drawer"
            [attr.aria-label]="mobileOpen() ? 'Close navigation menu' : 'Open navigation menu'"
            class="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-pill)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-main)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] md:hidden"
          >
            <lucide-icon [img]="mobileOpen() ? closeIcon : menuIcon" class="h-4 w-4" [size]="16" />
          </button>
        </div>
      </div>

      @if (mobileOpen()) {
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          class="hgv-panel-in mx-auto mt-2 max-w-[1100px] overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 p-3 shadow-[var(--shadow-lg)] backdrop-blur-xl md:hidden"
        >
          <div class="flex flex-col gap-1">
            @for (item of navItems; track item.target) {
              @let isCurrent = activeSectionService.activeSection() === item.target;
              <button
                type="button"
                (click)="navigateToSection(item.target)"
                [class]="
                  'flex min-h-[44px] items-center justify-between rounded-[var(--radius-md)] px-3 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ' +
                  (isCurrent
                    ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                    : 'text-[var(--text-main)] hover:bg-[var(--bg-elevated)]')
                "
              >
                <span>{{ item.label }}</span>
                @if (isCurrent) {
                  <span class="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]"></span>
                }
              </button>
            }
          </div>
        </nav>
      }
    </header>
  `,
})
export class HeaderComponent {
  protected readonly commandService = inject(CommandCenterService);
  protected readonly activeSectionService = inject(ActiveSectionService);
  private readonly router = inject(Router);
  private readonly scrollService = inject(ScrollService);

  protected readonly navItems = NAV_ITEMS;
  protected readonly mobileOpen = signal(false);

  protected readonly arrowIcon = ArrowUpRight;
  protected readonly searchIcon = Search;
  protected readonly menuIcon = Menu;
  protected readonly closeIcon = X;

  protected navigateToSection(sectionId: string): void {
    this.mobileOpen.set(false);
    if (this.router.url.split('#')[0] !== '/') {
      void this.router.navigate(['/'], { state: { scrollTo: sectionId } });
      return;
    }
    this.scrollService.scrollToSection(sectionId);
  }
}
