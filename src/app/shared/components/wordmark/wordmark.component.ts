import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { PROFILE_DATA } from '@core/data/profile.data';

@Component({
  selector: 'hgv-wordmark',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="inline-flex items-baseline gap-1.5 select-none">
      <span
        class="text-sm font-semibold tracking-tight text-[var(--text-main)] sm:text-[15px]"
        style="font-family: var(--font-display)"
      >
        {{ compact() ? profile.brand : profile.fullName }}
      </span>
      <span
        class="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]"
        aria-hidden="true"
      ></span>
    </span>
  `,
})
export class WordmarkComponent {
  readonly compact = input(false);
  protected readonly profile = PROFILE_DATA;
}
