import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ToastService } from '@core/services/toast.service';
import { CheckCircle2, LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'hgv-toast-container',
  standalone: true,
  imports: [LucideAngularModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      aria-live="polite"
      aria-atomic="true"
      class="pointer-events-none fixed bottom-5 right-5 z-50 flex flex-col gap-2"
    >
      @for (toast of toastService.toasts(); track toast.id) {
        <div
          class="hgv-panel-in pointer-events-auto flex items-center gap-2.5 rounded-[var(--radius-pill)] border border-[var(--accent-border)] bg-[var(--bg-surface)]/95 px-4 py-2.5 text-xs font-medium text-[var(--text-main)] shadow-[var(--shadow-lg)] backdrop-blur-xl"
        >
          <lucide-icon
            [img]="checkIcon"
            class="h-4 w-4 shrink-0 text-[var(--accent-secondary)]"
            [size]="16"
          />
          <span>{{ toast.text }}</span>
        </div>
      }
    </div>
  `,
})
export class ToastContainerComponent {
  protected readonly toastService = inject(ToastService);
  protected readonly checkIcon = CheckCircle2;
}
