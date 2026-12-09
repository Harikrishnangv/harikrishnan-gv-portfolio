import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PROFILE_DATA } from '@core/data/profile.data';
import { ResumeService } from '@core/services/resume.service';
import { FileWarning, LucideAngularModule, X } from 'lucide-angular';

@Component({
  selector: 'hgv-resume-modal',
  standalone: true,
  imports: [LucideAngularModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (resumeService.modalOpen()) {
      <div class="fixed inset-0 z-50 flex items-center justify-center px-4">
        <button
          type="button"
          tabindex="-1"
          aria-label="Close resume modal backdrop"
          (click)="resumeService.closeModal()"
          class="fixed inset-0 bg-black/65 backdrop-blur-xs"
        ></button>
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          (keydown.escape)="resumeService.closeModal()"
          class="relative z-10 w-full max-w-md rounded-[var(--radius-xl)] border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-lg)]"
        >
          <div class="flex items-start justify-between gap-4">
            <div class="flex items-center gap-2.5">
              <span
                class="flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] bg-[var(--accent-soft)]"
              >
                <lucide-icon
                  [img]="warningIcon"
                  class="h-5 w-5 text-[var(--accent-secondary)]"
                  [size]="20"
                />
              </span>
              <h2 id="resume-modal-title" class="text-lg font-bold text-[var(--text-main)]">
                Resume PDF Pending Upload
              </h2>
            </div>
            <button
              type="button"
              (click)="resumeService.closeModal()"
              aria-label="Close resume notice"
              class="rounded-[var(--radius-sm)] p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-main)]"
            >
              <lucide-icon [img]="closeIcon" class="h-4 w-4" [size]="16" />
            </button>
          </div>

          <p class="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
            Place your verified resume PDF at
            <code
              class="rounded bg-[var(--bg-secondary)] px-1.5 py-0.5 font-mono text-xs text-[var(--text-main)]"
            >
              public/{{ profile.resumePdfPath }}
            </code>
            and set <code class="font-mono text-xs">resumeAvailable: true</code> in
            <code class="font-mono text-xs">src/app/core/data/profile.data.ts</code>.
          </p>

          <div class="mt-6 flex justify-end">
            <button
              type="button"
              (click)="resumeService.closeModal()"
              class="rounded-[var(--radius-md)] bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-[var(--text-on-accent)]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    }
  `,
})
export class ResumeModalComponent {
  protected readonly resumeService = inject(ResumeService);
  protected readonly profile = PROFILE_DATA;
  protected readonly warningIcon = FileWarning;
  protected readonly closeIcon = X;
}
