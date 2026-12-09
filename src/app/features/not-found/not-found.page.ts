import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArrowLeft, LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'hgv-not-found-page',
  standalone: true,
  imports: [RouterLink, LucideAngularModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="hgv-container py-24 text-center">
      <p
        class="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-secondary)]"
      >
        HTTP 404
      </p>
      <h1 class="mt-3 text-4xl font-bold text-[var(--text-main)]">Route Not Found</h1>
      <p class="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
        The requested resource does not exist in this portfolio application. Return to the home
        overview or press Ctrl+K to jump anywhere.
      </p>
      <a
        routerLink="/"
        class="mt-6 inline-flex items-center gap-2 rounded-[var(--radius-md)] bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--text-on-accent)]"
      >
        <lucide-icon [img]="arrowLeftIcon" class="h-4 w-4" [size]="16" />
        Return Home
      </a>
    </section>
  `,
})
export class NotFoundPage {
  protected readonly arrowLeftIcon = ArrowLeft;
}
