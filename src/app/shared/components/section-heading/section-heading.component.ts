import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'hgv-section-heading',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div class="max-w-2xl">
        <p
          class="mb-2 inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.14em] uppercase text-[var(--accent-secondary)]"
        >
          <span
            class="h-1.5 w-1.5 rounded-full bg-[var(--accent-secondary)]"
            aria-hidden="true"
          ></span>
          {{ eyebrow() }}
        </p>
        <h2
          [attr.id]="headingId() || null"
          class="text-3xl font-bold tracking-tight text-[var(--text-main)] sm:text-4xl"
        >
          {{ title() }}
        </h2>
        @if (description()) {
          <p class="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
            {{ description() }}
          </p>
        }
      </div>
      <div class="shrink-0 empty:hidden">
        <ng-content />
      </div>
    </div>
  `,
})
export class SectionHeadingComponent {
  readonly headingId = input<string>('');
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly description = input<string>('');
}
