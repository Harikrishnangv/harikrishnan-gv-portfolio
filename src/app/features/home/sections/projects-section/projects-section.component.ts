import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { WORK_PROJECTS, WORK_SECTION_HEADER } from '@core/data/work-projects.data';
import { SectionHeadingComponent } from '@shared/components/section-heading/section-heading.component';
import { RevealOnScrollDirective } from '@shared/directives/reveal-on-scroll.directive';
import { SpotlightSurfaceDirective } from '@shared/directives/spotlight-surface.directive';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ExternalLink,
  Layers,
  Lock,
  LucideAngularModule,
} from 'lucide-angular';

@Component({
  selector: 'hgv-projects-section',
  standalone: true,
  imports: [
    LucideAngularModule,
    SectionHeadingComponent,
    RevealOnScrollDirective,
    SpotlightSurfaceDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="work" aria-labelledby="work-heading" hgvRevealOnScroll class="hgv-section">
      <div class="hgv-container">
        <hgv-section-heading
          headingId="work-heading"
          [eyebrow]="header.eyebrow"
          [title]="header.title"
          [description]="header.subtitle"
        />

        <div class="grid auto-rows-fr gap-6 lg:grid-cols-2">
          @for (project of projects; track project.id) {
            @let isArchOpen = expandedArchitectureId() === project.id;
            <article
              hgvSpotlightSurface
              class="hgv-card hgv-spotlight flex h-full flex-col justify-between rounded-[var(--radius-xl)] border border-[var(--accent-border)]/45 bg-[var(--bg-surface)] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.03),var(--shadow-sm)] transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:shadow-[0_20px_54px_rgba(0,0,0,0.65),0_0_28px_rgba(226,199,153,0.14)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-7"
            >
              <div>
                <!-- 1. Category Label -->
                <p
                  class="font-mono text-xs font-medium tracking-[0.12em] uppercase text-[var(--accent-primary)]"
                >
                  {{ project.categoryLabel }}
                </p>

                <!-- 2. Project Title -->
                <h3
                  class="mt-2.5 text-xl font-bold tracking-tight text-[var(--text-main)] sm:text-2xl"
                >
                  {{ project.title }}
                </h3>

                <!-- 3. One-line Summary -->
                <p class="mt-2.5 text-sm leading-relaxed text-[#D4D4D8]">
                  {{ project.summary }}
                </p>

                <!-- 4. Role Line -->
                <p class="mt-3 font-mono text-xs text-[#C4C4CC]">
                  {{ project.role }}
                </p>

                <!-- 5. Bullets (zero truncation / ellipses) -->
                <ul class="mt-5 space-y-2.5">
                  @for (bullet of project.bullets; track $index) {
                    <li class="flex items-start gap-2.5 text-sm leading-relaxed text-[#D4D4D8]">
                      <lucide-icon
                        [img]="checkIcon"
                        class="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]"
                        [size]="14"
                        aria-hidden="true"
                      />
                      <span>{{ bullet }}</span>
                    </li>
                  }
                </ul>
              </div>

              <div class="mt-6">
                <!-- 6. Tech Tags (matching Hero chip style) -->
                <ul aria-label="Technologies used" class="flex flex-wrap gap-1.5">
                  @for (tag of project.tags; track $index) {
                    <li
                      class="rounded-[var(--radius-pill)] border border-[var(--border-hairline)] bg-[var(--bg-primary)]/75 px-2.5 py-0.5 font-mono text-[11px] text-[#D4D4D8]"
                    >
                      {{ tag }}
                    </li>
                  }
                </ul>

                <!-- 7. Subtle Expandable Architecture Overview -->
                <div
                  class="mt-5 rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-primary)]/60"
                >
                  <button
                    type="button"
                    (click)="toggleArchitecture(project.id)"
                    [attr.aria-expanded]="isArchOpen"
                    [attr.aria-controls]="'arch-panel-' + project.id"
                    class="flex w-full items-center justify-between gap-3 rounded-[var(--radius-md)] px-3.5 py-2.5 text-left text-xs font-medium text-[#D4D4D8] transition-colors hover:text-[var(--text-main)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-surface)] motion-reduce:transition-none"
                  >
                    <span class="inline-flex items-center gap-2">
                      <lucide-icon
                        [img]="layersIcon"
                        class="h-3.5 w-3.5 text-[var(--accent-primary)]"
                        [size]="14"
                      />
                      <span>Architecture</span>
                      <span class="font-mono text-[10px] text-[#A1A1AA]">
                        · {{ project.architecture.note }}
                      </span>
                    </span>
                    <lucide-icon
                      [img]="chevronIcon"
                      [class]="
                        isArchOpen
                          ? 'h-4 w-4 rotate-180 text-[var(--accent-primary)] transition-transform duration-150 motion-reduce:transition-none'
                          : 'h-4 w-4 text-[#A1A1AA] transition-transform duration-150 motion-reduce:transition-none'
                      "
                      [size]="16"
                    />
                  </button>

                  @if (isArchOpen) {
                    <div
                      [id]="'arch-panel-' + project.id"
                      class="border-t border-[var(--border-hairline)] px-3.5 py-3"
                    >
                      <div class="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
                        @for (step of project.architecture.steps; track $index; let last = $last) {
                          <span
                            class="rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-1 text-[#E4E4E7]"
                          >
                            {{ step }}
                          </span>
                          @if (!last) {
                            <lucide-icon
                              [img]="arrowRightIcon"
                              class="h-3 w-3 shrink-0 text-[var(--accent-primary)]"
                              [size]="12"
                              aria-hidden="true"
                            />
                          }
                        }
                      </div>
                    </div>
                  }
                </div>

                <!-- 8. Link / Visibility Area -->
                <div
                  class="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4"
                >
                  @if (project.links.badgeLabel) {
                    <span
                      class="inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-1 font-mono text-[11px] text-[#C4C4CC]"
                    >
                      <lucide-icon
                        [img]="lockIcon"
                        class="h-3 w-3 shrink-0 text-[var(--accent-primary)]"
                        [size]="12"
                        aria-hidden="true"
                      />
                      <span>{{ project.links.badgeLabel }}</span>
                    </span>
                  }

                  @if (project.links.githubUrl || project.links.liveDemoUrl) {
                    <div class="flex flex-wrap items-center gap-2.5">
                      @if (project.links.githubUrl) {
                        <a
                          [href]="project.links.githubUrl"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-main)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                        >
                          <span>GitHub</span>
                          <lucide-icon [img]="externalIcon" [size]="12" />
                        </a>
                      }
                      @if (project.links.liveDemoUrl) {
                        <a
                          [href]="project.links.liveDemoUrl"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 py-1.5 text-xs font-medium text-[var(--accent-primary)] transition-colors hover:bg-[var(--accent-primary)] hover:text-[var(--text-on-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                        >
                          <span>Live Demo</span>
                          <lucide-icon [img]="externalIcon" [size]="12" />
                        </a>
                      }
                    </div>
                  }
                </div>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class ProjectsSectionComponent {
  protected readonly header = WORK_SECTION_HEADER;
  protected readonly projects = WORK_PROJECTS;
  protected readonly expandedArchitectureId = signal<string | null>(null);

  protected readonly checkIcon = Check;
  protected readonly layersIcon = Layers;
  protected readonly chevronIcon = ChevronDown;
  protected readonly arrowRightIcon = ArrowRight;
  protected readonly lockIcon = Lock;
  protected readonly externalIcon = ExternalLink;

  protected toggleArchitecture(projectId: string): void {
    this.expandedArchitectureId.update((current) => (current === projectId ? null : projectId));
  }
}
