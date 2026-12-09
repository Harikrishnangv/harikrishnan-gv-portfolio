import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  NgZone,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { SITE_LOCATION } from '@core/config/site.config';
import { PROFILE_DATA } from '@core/data/profile.data';
import { CommandCenterService } from '@core/services/command-center.service';
import { WordmarkComponent } from '@shared/components/wordmark/wordmark.component';
import { Clock, LucideAngularModule } from 'lucide-angular';

function formatIstTime(): string {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(new Date());
}

@Component({
  selector: 'hgv-footer',
  standalone: true,
  imports: [WordmarkComponent, LucideAngularModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="border-t border-[var(--border-hairline)] bg-[var(--bg-primary)] py-10">
      <div class="hgv-container flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div class="flex flex-wrap items-center gap-4">
          <hgv-wordmark />
          <span class="hidden h-3.5 w-px bg-[var(--border-hairline)] sm:inline-block"></span>
          <p class="text-xs text-[var(--text-muted)]">{{ profile.tagline }}</p>
        </div>

        <div class="flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)]">
          <span
            class="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] text-[var(--text-main)]"
            [attr.aria-label]="'Local time in ' + siteLocation + ', IST'"
          >
            <lucide-icon [img]="clockIcon" class="text-[var(--accent-primary)]" [size]="12" />
            <span>{{ siteLocation }} · IST {{ localTime() }}</span>
          </span>

          <button
            type="button"
            (click)="commandService.open()"
            class="hgv-tactile rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] text-[var(--text-main)] transition-colors hover:border-[var(--accent-border)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]"
          >
            {{ commandService.shortcutLabel }} Command Menu
          </button>

          <span class="text-[#A1A1AA]">© {{ currentYear }} {{ profile.fullName }}</span>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly ngZone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly commandService = inject(CommandCenterService);
  protected readonly profile = PROFILE_DATA;
  protected readonly siteLocation = SITE_LOCATION;
  protected readonly currentYear = new Date().getFullYear();
  protected readonly localTime = signal(formatIstTime());
  protected readonly clockIcon = Clock;

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      let intervalId: number | undefined;

      this.ngZone.runOutsideAngular(() => {
        intervalId = window.setInterval(() => {
          this.ngZone.run(() => {
            this.localTime.set(formatIstTime());
          });
        }, 30_000);
      });

      this.destroyRef.onDestroy(() => {
        if (intervalId !== undefined) {
          window.clearInterval(intervalId);
        }
      });
    }
  }
}
