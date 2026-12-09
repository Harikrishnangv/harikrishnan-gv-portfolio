import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { SKILL_GROUPS } from '@core/data/skills.data';
import { SectionHeadingComponent } from '@shared/components/section-heading/section-heading.component';
import { RevealOnScrollDirective } from '@shared/directives/reveal-on-scroll.directive';
import { SpotlightSurfaceDirective } from '@shared/directives/spotlight-surface.directive';
import { Database, LucideAngularModule, LucideIconData, Server, ShieldCheck } from 'lucide-angular';

@Component({
  selector: 'hgv-skills-section',
  standalone: true,
  imports: [
    LucideAngularModule,
    SectionHeadingComponent,
    RevealOnScrollDirective,
    SpotlightSurfaceDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="about"
      aria-labelledby="about-heading"
      hgvRevealOnScroll
      class="hgv-section hgv-section-alt"
    >
      <div class="hgv-container">
        <hgv-section-heading
          headingId="about-heading"
          eyebrow="Capabilities"
          title="Backend depth across APIs, persistence, and delivery."
          description="Core engineering pillars applied daily in healthcare commerce and enterprise Java systems."
        />

        <div class="grid gap-5 md:grid-cols-3">
          @for (group of skillGroups; track group.id; let idx = $index) {
            <button
              type="button"
              hgvSpotlightSurface
              (click)="togglePillar(group.id)"
              [attr.aria-pressed]="activePillarId() === group.id"
              [class]="
                activePillarId() === group.id
                  ? 'hgv-card hgv-spotlight group flex h-full flex-col justify-between rounded-[var(--radius-xl)] border-[var(--accent-border)] p-6 text-left transition-[transform,border-color] duration-200 hover:-translate-y-0.5'
                  : 'hgv-card hgv-spotlight group flex h-full flex-col justify-between rounded-[var(--radius-xl)] p-6 text-left transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[#3F3F46]'
              "
            >
              <div>
                <div class="flex items-center justify-between gap-3">
                  <span
                    [class]="
                      activePillarId() === group.id
                        ? 'inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-primary)] transition-colors'
                        : 'inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-main)] transition-colors group-hover:border-[#3F3F46]'
                    "
                  >
                    <lucide-icon [img]="pillarIcon(group.id)" [size]="18" />
                  </span>
                  <span class="font-mono text-[11px] tracking-wider text-[var(--text-subtle)]">
                    0{{ idx + 1 }}
                  </span>
                </div>

                <h3 class="mt-5 text-lg font-semibold tracking-tight text-[var(--text-main)]">
                  {{ group.category }}
                </h3>
                <p class="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {{ group.description }}
                </p>
              </div>

              <div
                class="mt-6 flex flex-wrap gap-1.5 border-t border-[var(--border-hairline)] pt-4"
              >
                @for (item of group.items; track $index) {
                  <span
                    [class]="
                      activePillarId() === group.id
                        ? 'rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--accent-primary)]'
                        : 'rounded-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]'
                    "
                  >
                    {{ item }}
                  </span>
                }
              </div>
            </button>
          }
        </div>
      </div>
    </section>
  `,
})
export class SkillsSectionComponent {
  protected readonly skillGroups = SKILL_GROUPS;
  protected readonly activePillarId = signal<string | null>('backend-apis');

  private readonly iconMap: Readonly<Record<string, LucideIconData>> = {
    'backend-apis': Server,
    'data-persistence': Database,
    'security-delivery': ShieldCheck,
  };

  protected pillarIcon(id: string): LucideIconData {
    return this.iconMap[id] ?? Server;
  }

  protected togglePillar(id: string): void {
    this.activePillarId.update((current) => (current === id ? null : id));
  }
}
