import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type BadgeVariant = 'default' | 'accent' | 'warning';

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  default: 'border-[var(--border-hairline)] bg-[var(--bg-secondary)] text-[var(--text-muted)]',
  accent: 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-secondary)]',
  warning: 'border-[rgba(234,179,8,0.32)] bg-[rgba(234,179,8,0.1)] text-[var(--status-warning)]',
};

@Component({
  selector: 'hgv-badge',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span [class]="badgeClasses()">
      <ng-content />
    </span>
  `,
})
export class BadgeComponent {
  readonly variant = input<BadgeVariant>('default');

  protected readonly badgeClasses = computed(
    () =>
      `inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border px-2.5 py-1 text-xs font-medium ${VARIANT_CLASSES[this.variant()]}`,
  );
}
