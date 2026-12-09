import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EDUCATION_DATA } from '@core/data/education.data';
import { EXPERIENCE_DATA } from '@core/data/experience.data';
import { SectionHeadingComponent } from '@shared/components/section-heading/section-heading.component';
import { RevealOnScrollDirective } from '@shared/directives/reveal-on-scroll.directive';
import { LucideAngularModule, MapPin } from 'lucide-angular';

@Component({
  selector: 'hgv-experience-section',
  standalone: true,
  imports: [LucideAngularModule, SectionHeadingComponent, RevealOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="experience"
      aria-labelledby="experience-heading"
      hgvRevealOnScroll
      class="hgv-section"
    >
      <div class="hgv-container">
        <hgv-section-heading
          headingId="experience-heading"
          eyebrow="Timeline"
          title="Experience & Academic Background"
          description="Production Java backend engineering and verified Computer Science credentials."
        />

        <!-- Experience rows -->
        <div
          class="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]"
        >
          @for (exp of experiences; track exp.id) {
            <article class="grid gap-4 py-7 md:grid-cols-12 md:gap-8">
              <div class="space-y-1.5 md:col-span-4">
                <p class="font-mono text-xs tracking-wider uppercase text-[var(--accent-primary)]">
                  {{ exp.startDate }} — {{ exp.endDate }}
                </p>
                <p class="inline-flex items-center gap-1.5 text-xs text-[var(--text-subtle)]">
                  <lucide-icon [img]="mapPinIcon" [size]="12" />
                  <span>{{ exp.location }}</span>
                </p>
              </div>

              <div class="md:col-span-8">
                <div class="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 class="text-lg font-semibold tracking-tight text-[var(--text-main)]">
                    {{ exp.designation }}
                    <span class="font-normal text-[var(--text-muted)]">· {{ exp.company }}</span>
                  </h3>
                </div>

                <p class="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {{ exp.summary }}
                </p>

                <ul class="mt-4 space-y-1.5 text-sm text-[var(--text-muted)]">
                  @for (highlight of exp.highlights; track $index) {
                    <li class="flex items-start gap-2.5">
                      <span
                        class="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-primary)]"
                        aria-hidden="true"
                      ></span>
                      <span>{{ highlight }}</span>
                    </li>
                  }
                </ul>
              </div>
            </article>
          }

          <!-- Education rows -->
          @for (edu of educationList; track edu.id) {
            <article class="grid gap-4 py-5 md:grid-cols-12 md:gap-8">
              <div class="space-y-1 md:col-span-4">
                <p class="font-mono text-xs tracking-wider uppercase text-[var(--text-subtle)]">
                  {{ edu.period }}
                </p>
                <p class="text-xs text-[var(--text-subtle)]">{{ edu.location }}</p>
              </div>

              <div
                class="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline md:col-span-8"
              >
                <div>
                  <h3 class="text-base font-medium text-[var(--text-main)]">
                    {{ edu.degree }}
                  </h3>
                  <p class="mt-0.5 text-sm text-[var(--text-muted)]">
                    {{ edu.institution }} · {{ edu.university }}
                  </p>
                </div>

                <span
                  class="w-fit shrink-0 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-0.5 font-mono text-xs text-[var(--accent-primary)]"
                >
                  {{ edu.scoreLabel }}: {{ edu.cgpa }}
                </span>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class ExperienceSectionComponent {
  protected readonly experiences = EXPERIENCE_DATA;
  protected readonly educationList = EDUCATION_DATA;
  protected readonly mapPinIcon = MapPin;
}
