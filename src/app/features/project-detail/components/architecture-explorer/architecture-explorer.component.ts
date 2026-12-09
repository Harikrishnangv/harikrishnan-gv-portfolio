import { ChangeDetectionStrategy, Component, computed, input, linkedSignal } from '@angular/core';
import { ArchitectureNode } from '@core/models/portfolio.model';
import { BadgeComponent } from '@shared/components/badge/badge.component';
import { ArrowLeft, ArrowRight, Info, Layers3, LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'hgv-architecture-explorer',
  standalone: true,
  imports: [LucideAngularModule, BadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="space-y-6 rounded-[var(--radius-xl)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7"
    >
      <div
        class="flex flex-col gap-3 border-b border-[var(--border-hairline)] pb-5 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <div
            class="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent-secondary)]"
          >
            <lucide-icon [img]="layersIcon" class="h-4 w-4" [size]="16" />
            <span>Interactive System Topology</span>
          </div>
          <h3 class="mt-1 text-xl font-bold text-[var(--text-main)]">{{ projectTitle() }}</h3>
        </div>
        @if (illustrative()) {
          <hgv-badge variant="warning">
            <lucide-icon [img]="infoIcon" class="h-3.5 w-3.5" [size]="14" />
            Illustrative Reference Architecture
          </hgv-badge>
        }
      </div>

      @if (illustrative()) {
        <p
          class="rounded-[var(--radius-md)] border border-[rgba(234,179,8,0.25)] bg-[rgba(234,179,8,0.07)] px-4 py-2.5 text-xs leading-relaxed text-[var(--text-muted)]"
        >
          {{ illustrativeNote() }}
        </p>
      }

      <div
        role="tablist"
        [attr.aria-label]="projectTitle() + ' architecture layers'"
        class="flex flex-col gap-2 lg:flex-row lg:items-center lg:overflow-x-auto lg:pb-2"
      >
        @for (node of nodes(); track node.id; let idx = $index; let last = $last) {
          @let isSelected = node.id === activeNode()?.id;
          <div class="flex flex-col items-stretch gap-2 lg:flex-row lg:items-center">
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="isSelected"
              [attr.aria-controls]="'arch-panel-' + node.id"
              [id]="'arch-tab-' + node.id"
              (click)="selectedId.set(node.id)"
              [class]="
                'relative min-h-[48px] rounded-[var(--radius-md)] border px-3.5 py-2.5 text-left transition-all ' +
                (isSelected
                  ? 'border-[var(--accent-secondary)] bg-[var(--accent-soft)] text-[var(--text-main)] shadow-[var(--shadow-sm)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-secondary)] text-[var(--text-muted)] hover:border-[var(--accent-border)] hover:text-[var(--text-main)]')
              "
            >
              <div
                class="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-[var(--accent-secondary)]"
              >
                <span>0{{ idx + 1 }}</span>
                @if (isSelected) {
                  <span
                    class="hgv-pulse-dot h-1.5 w-1.5 rounded-full bg-[var(--accent-secondary)]"
                  ></span>
                }
              </div>
              <div class="whitespace-nowrap text-sm font-semibold">{{ node.label }}</div>
            </button>

            @if (!last) {
              <lucide-icon
                [img]="arrowRightIcon"
                class="mx-auto hidden h-4 w-4 shrink-0 text-[var(--text-subtle)] lg:block"
                [size]="16"
              />
            }
          </div>
        }
      </div>

      @if (activeNode(); as node) {
        <div
          [id]="'arch-panel-' + node.id"
          role="tabpanel"
          [attr.aria-labelledby]="'arch-tab-' + node.id"
          class="hgv-panel-in space-y-5 rounded-[var(--radius-lg)] border border-[var(--border-hairline)] bg-[var(--bg-secondary)] p-5"
        >
          <div class="grid gap-6 lg:grid-cols-12">
            <div class="min-w-0 space-y-4 lg:col-span-7">
              <div>
                <span
                  class="font-mono text-xs uppercase tracking-wider text-[var(--accent-secondary)]"
                >
                  {{ node.layer }}
                </span>
                <h4 class="mt-1 text-xl font-bold text-[var(--text-main)]">{{ node.label }}</h4>
                <p class="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {{ node.purpose }}
                </p>
              </div>

              <div
                class="rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4"
              >
                <div
                  class="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-subtle)]"
                >
                  Data Flow
                </div>
                <p class="mt-1.5 text-sm leading-relaxed text-[var(--text-main)]">
                  {{ node.dataFlow }}
                </p>
              </div>

              <div
                class="rounded-[var(--radius-md)] border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4"
              >
                <div
                  class="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-secondary)]"
                >
                  My Contribution
                </div>
                <p class="mt-1.5 text-sm leading-relaxed text-[var(--text-main)]">
                  {{ node.contribution }}
                </p>
              </div>
            </div>

            <div class="min-w-0 space-y-5 lg:col-span-5">
              <div>
                <h5
                  class="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-subtle)]"
                >
                  Technologies Used
                </h5>
                <div class="flex flex-wrap gap-2">
                  @for (tech of node.technologies; track $index) {
                    <span
                      class="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs text-[var(--text-main)]"
                    >
                      {{ tech }}
                    </span>
                  }
                </div>
              </div>

              <div>
                <h5
                  class="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-subtle)]"
                >
                  Engineering Concepts
                </h5>
                <ul class="space-y-2">
                  @for (concept of node.concepts; track $index) {
                    <li
                      class="flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--text-main)]"
                    >
                      <span
                        class="h-1.5 w-1.5 rounded-full bg-[var(--accent-secondary)]"
                        aria-hidden="true"
                      ></span>
                      {{ concept }}
                    </li>
                  }
                </ul>
              </div>
            </div>
          </div>

          <div
            class="flex items-center justify-between border-t border-[var(--border-hairline)] pt-4 text-xs"
          >
            <button
              type="button"
              [disabled]="activeIndex() <= 0"
              (click)="stepNode(-1)"
              class="inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 font-medium text-[var(--text-main)] transition-colors hover:border-[var(--accent-border)] disabled:opacity-40"
            >
              <lucide-icon [img]="arrowLeftIcon" class="h-3.5 w-3.5" [size]="14" />
              Previous Layer
            </button>
            <span class="font-mono text-[11px] text-[var(--text-subtle)]">
              Layer {{ activeIndex() + 1 }} / {{ nodes().length }}
            </span>
            <button
              type="button"
              [disabled]="activeIndex() >= nodes().length - 1"
              (click)="stepNode(1)"
              class="inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 font-medium text-[var(--text-main)] transition-colors hover:border-[var(--accent-border)] disabled:opacity-40"
            >
              Next Layer
              <lucide-icon [img]="arrowRightIcon" class="h-3.5 w-3.5" [size]="14" />
            </button>
          </div>
        </div>
      }
    </div>
  `,
})
export class ArchitectureExplorerComponent {
  readonly projectTitle = input.required<string>();
  readonly illustrative = input(true);
  readonly illustrativeNote = input('');
  readonly nodes = input.required<readonly ArchitectureNode[]>();

  protected readonly selectedId = linkedSignal(() => this.nodes()[0]?.id ?? '');
  protected readonly activeIndex = computed(() => {
    const idx = this.nodes().findIndex((node) => node.id === this.selectedId());
    return idx >= 0 ? idx : 0;
  });
  protected readonly activeNode = computed(() => this.nodes()[this.activeIndex()]);

  protected readonly layersIcon = Layers3;
  protected readonly infoIcon = Info;
  protected readonly arrowLeftIcon = ArrowLeft;
  protected readonly arrowRightIcon = ArrowRight;

  protected stepNode(delta: 1 | -1): void {
    const list = this.nodes();
    const next = list[this.activeIndex() + delta];
    if (next) {
      this.selectedId.set(next.id);
    }
  }
}
