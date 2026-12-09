import { ChangeDetectionStrategy, Component, computed, effect, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROJECTS_DATA } from '@core/data/projects.data';
import { BadgeComponent } from '@shared/components/badge/badge.component';
import {
  ArrowLeft,
  CheckCircle2,
  Cpu,
  LucideAngularModule,
  ShieldAlert,
  Wrench,
} from 'lucide-angular';
import { ArchitectureExplorerComponent } from './components/architecture-explorer/architecture-explorer.component';

@Component({
  selector: 'hgv-project-detail-page',
  standalone: true,
  imports: [RouterLink, LucideAngularModule, BadgeComponent, ArchitectureExplorerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (!project()) {
      <div class="hgv-container py-24 text-center">
        <h1 class="text-3xl font-bold text-[var(--text-main)]">Project Case Study Not Found</h1>
        <p class="mt-3 text-sm text-[var(--text-muted)]">
          The requested case study could not be located. Return to the portfolio home to browse all
          projects.
        </p>
        <a
          routerLink="/"
          class="mt-6 inline-flex items-center gap-2 rounded-[var(--radius-md)] bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--text-on-accent)]"
        >
          <lucide-icon [img]="arrowLeftIcon" class="h-4 w-4" [size]="16" />
          Back to Portfolio
        </a>
      </div>
    } @else {
      @let item = project()!;
      <article class="py-12 sm:py-16">
        <div class="hgv-container space-y-12">
          <div>
            <a
              routerLink="/"
              fragment="projects"
              class="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--accent-secondary)]"
            >
              <lucide-icon [img]="arrowLeftIcon" class="h-4 w-4" [size]="16" />
              Back to Project Discovery
            </a>

            <div class="mt-6 flex flex-wrap items-center gap-2.5">
              <hgv-badge variant="accent">{{ item.category }} Platform</hgv-badge>
              @if (item.architectureIllustrative) {
                <hgv-badge variant="warning">Illustrative System Topology</hgv-badge>
              }
            </div>

            <h1 class="mt-4 text-3xl font-bold tracking-tight text-[var(--text-main)] sm:text-5xl">
              {{ item.title }}
            </h1>
            <p class="mt-4 max-w-3xl text-lg leading-relaxed text-[var(--text-muted)]">
              {{ item.overview }}
            </p>

            <div class="mt-6 flex flex-wrap gap-2">
              @for (tech of item.techStack; track tech) {
                <span
                  class="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-xs text-[var(--text-main)]"
                >
                  {{ tech }}
                </span>
              }
            </div>
          </div>

          <section class="grid gap-6 md:grid-cols-2">
            <div class="hgv-card rounded-[var(--radius-xl)] p-6">
              <h2 class="text-lg font-bold text-[var(--text-main)]">Business Context</h2>
              <p class="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                {{ item.businessContext }}
              </p>
            </div>

            <div class="hgv-card rounded-[var(--radius-xl)] p-6">
              <h2 class="text-lg font-bold text-[var(--text-main)]">My Responsibilities</h2>
              <ul class="mt-3 space-y-2 text-sm text-[var(--text-main)]">
                @for (resp of item.responsibilities; track resp) {
                  <li class="flex items-start gap-2.5">
                    <lucide-icon
                      [img]="checkIcon"
                      class="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-secondary)]"
                      [size]="16"
                    />
                    <span>{{ resp }}</span>
                  </li>
                }
              </ul>
            </div>
          </section>

          <section aria-label="Interactive Project Architecture">
            <hgv-architecture-explorer
              [projectTitle]="item.title"
              [illustrative]="item.architectureIllustrative"
              [illustrativeNote]="item.architectureNote"
              [nodes]="item.architectureNodes"
            />
          </section>

          <section class="grid gap-6 lg:grid-cols-3">
            <div
              class="rounded-[var(--radius-xl)] border border-[var(--border-hairline)] bg-[var(--bg-secondary)] p-6"
            >
              <div
                class="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--status-warning)]"
              >
                <lucide-icon [img]="shieldAlertIcon" class="h-4 w-4" [size]="16" />
                Engineering Challenges
              </div>
              <ul class="space-y-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                @for (challenge of item.challenges; track challenge) {
                  <li>• {{ challenge }}</li>
                }
              </ul>
            </div>

            <div
              class="rounded-[var(--radius-xl)] border border-[var(--border-hairline)] bg-[var(--bg-secondary)] p-6"
            >
              <div
                class="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-secondary)]"
              >
                <lucide-icon [img]="wrenchIcon" class="h-4 w-4" [size]="16" />
                Implemented Solutions
              </div>
              <ul class="space-y-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                @for (solution of item.solutions; track solution) {
                  <li>• {{ solution }}</li>
                }
              </ul>
            </div>

            <div
              class="rounded-[var(--radius-xl)] border border-[var(--accent-border)] bg-[var(--accent-soft)] p-6"
            >
              <div
                class="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-secondary)]"
              >
                <lucide-icon [img]="cpuIcon" class="h-4 w-4" [size]="16" />
                Key Contributions
              </div>
              <ul class="space-y-2.5 text-sm font-medium text-[var(--text-main)]">
                @for (contribution of item.contributions; track contribution) {
                  <li class="flex items-start gap-2">
                    <lucide-icon
                      [img]="checkIcon"
                      class="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-secondary)]"
                      [size]="16"
                    />
                    <span>{{ contribution }}</span>
                  </li>
                }
              </ul>
            </div>
          </section>
        </div>
      </article>
    }
  `,
})
export class ProjectDetailPage {
  readonly slug = input<string>('');
  protected readonly project = computed(() =>
    PROJECTS_DATA.find((item) => item.slug === this.slug()),
  );

  protected readonly arrowLeftIcon = ArrowLeft;
  protected readonly checkIcon = CheckCircle2;
  protected readonly shieldAlertIcon = ShieldAlert;
  protected readonly wrenchIcon = Wrench;
  protected readonly cpuIcon = Cpu;

  constructor() {
    effect(() => {
      this.slug();
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0 });
      }
    });
  }
}
