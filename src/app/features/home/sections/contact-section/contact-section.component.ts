import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PORTFOLIO_CONFIG } from '@core/config/portfolio.tokens';
import { PROFILE_DATA } from '@core/data/profile.data';
import { ToastService } from '@core/services/toast.service';
import { RevealOnScrollDirective } from '@shared/directives/reveal-on-scroll.directive';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  FileDown,
  Github,
  Linkedin,
  Loader2,
  LucideAngularModule,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-angular';
import { firstValueFrom } from 'rxjs';

type SubmitStatus =
  | { readonly state: 'idle' }
  | { readonly state: 'loading' }
  | { readonly state: 'success'; readonly message: string }
  | { readonly state: 'error'; readonly message: string };

@Component({
  selector: 'hgv-contact-section',
  standalone: true,
  imports: [ReactiveFormsModule, LucideAngularModule, RevealOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="contact"
      aria-labelledby="contact-heading"
      hgvRevealOnScroll
      class="hgv-section hgv-section-alt"
    >
      <div class="hgv-container">
        <div class="grid gap-10 lg:grid-cols-12 lg:items-start">
          <!-- High-impact Closing CTA -->
          <div class="space-y-6 lg:col-span-6">
            <p
              class="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.14em] uppercase text-[var(--accent-primary)]"
            >
              <span
                class="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]"
                aria-hidden="true"
              ></span>
              Direct Contact
            </p>

            <h2
              id="contact-heading"
              class="max-w-lg text-3xl font-bold tracking-[-0.03em] text-[var(--text-main)] sm:text-4xl md:text-5xl"
            >
              Have a project in mind? Let's build it.
            </h2>

            <p class="max-w-md text-base leading-relaxed text-[var(--text-muted)]">
              Open to Java Backend Developer roles, Spring Boot API architecture work, and full-time
              product engineering teams.
            </p>

            <div class="flex flex-wrap items-center gap-3 pt-1">
              @if (profile.email) {
                <button
                  type="button"
                  (click)="copyValue('email', profile.email)"
                  class="hgv-tactile inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--text-on-accent)] transition-colors hover:bg-[var(--accent-primary-hover)]"
                >
                  <lucide-icon
                    [img]="copiedField() === 'email' ? checkIcon : copyIcon"
                    [size]="16"
                  />
                  <span>{{ copiedField() === 'email' ? 'Copied!' : 'Copy Email' }}</span>
                </button>

                <a
                  [href]="'mailto:' + profile.email"
                  class="hgv-tactile inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-main)] transition-colors hover:border-[var(--accent-border)]"
                >
                  <lucide-icon [img]="mailIcon" [size]="16" />
                  <span>{{ profile.email }}</span>
                </a>
              }
            </div>

            <!-- Direct Channels & Social Links -->
            <div class="border-t border-[var(--border-hairline)] pt-6">
              <div
                class="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[var(--text-muted)]"
              >
                @if (profile.phone) {
                  <a
                    [href]="'tel:' + profile.phone"
                    class="inline-flex items-center gap-2 transition-colors hover:text-[var(--text-main)]"
                  >
                    <lucide-icon [img]="phoneIcon" [size]="14" />
                    <span>{{ profile.phone }}</span>
                  </a>
                }
                <span class="inline-flex items-center gap-2">
                  <lucide-icon [img]="mapPinIcon" [size]="14" />
                  <span>{{ profile.location }}</span>
                </span>
              </div>

              <div class="mt-4 flex flex-wrap items-center gap-2.5">
                @if (profile.linkedinUrl) {
                  <a
                    [href]="profile.linkedinUrl"
                    target="_blank"
                    rel="noreferrer"
                    class="hgv-tactile inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-main)] transition-colors hover:border-[var(--accent-border)]"
                  >
                    <lucide-icon [img]="linkedinIcon" [size]="14" />
                    <span>LinkedIn</span>
                    <lucide-icon [img]="arrowUpRightIcon" [size]="12" />
                  </a>
                }
                @if (profile.githubUrl) {
                  <a
                    [href]="profile.githubUrl"
                    target="_blank"
                    rel="noreferrer"
                    class="hgv-tactile inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-main)] transition-colors hover:border-[var(--accent-border)]"
                  >
                    <lucide-icon [img]="githubIcon" [size]="14" />
                    <span>GitHub</span>
                    <lucide-icon [img]="arrowUpRightIcon" [size]="12" />
                  </a>
                }
                @if (profile.resumeAvailable) {
                  <a
                    [href]="profile.resumePdfPath"
                    download
                    class="hgv-tactile inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-main)] transition-colors hover:border-[var(--accent-border)]"
                  >
                    <lucide-icon [img]="fileDownIcon" [size]="14" />
                    <span>Resume PDF</span>
                  </a>
                }
              </div>
            </div>
          </div>

          <!-- Inquiry Form -->
          <div class="hgv-card rounded-[var(--radius-xl)] p-6 sm:p-8 lg:col-span-6">
            <h3 class="text-base font-semibold text-[var(--text-main)]">Send a Message</h3>
            <p class="mt-1 text-xs text-[var(--text-muted)]">
              Validated client-side and dispatched to a configured backend delivery endpoint.
            </p>

            <form
              [formGroup]="contactForm"
              (ngSubmit)="onSubmit()"
              novalidate
              class="mt-5 space-y-4"
            >
              <div class="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    for="contact-name"
                    class="mb-1.5 block text-xs font-medium text-[var(--text-muted)]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autocomplete="name"
                    formControlName="name"
                    [attr.aria-invalid]="showError('name')"
                    class="h-10 w-full rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 text-sm text-[var(--text-main)] placeholder:text-[var(--text-subtle)] focus:border-[var(--accent-primary)] focus:outline-none"
                    placeholder="Recruiter / Hiring Manager"
                  />
                  @if (showError('name')) {
                    <p role="alert" class="mt-1 text-xs text-[var(--status-error)]">
                      Please enter at least 2 characters.
                    </p>
                  }
                </div>

                <div>
                  <label
                    for="contact-email"
                    class="mb-1.5 block text-xs font-medium text-[var(--text-muted)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autocomplete="email"
                    formControlName="email"
                    [attr.aria-invalid]="showError('email')"
                    class="h-10 w-full rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 text-sm text-[var(--text-main)] placeholder:text-[var(--text-subtle)] focus:border-[var(--accent-primary)] focus:outline-none"
                    placeholder="you@company.com"
                  />
                  @if (showError('email')) {
                    <p role="alert" class="mt-1 text-xs text-[var(--status-error)]">
                      Please enter a valid email address.
                    </p>
                  }
                </div>
              </div>

              <div>
                <label
                  for="contact-subject"
                  class="mb-1.5 block text-xs font-medium text-[var(--text-muted)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  formControlName="subject"
                  [attr.aria-invalid]="showError('subject')"
                  class="h-10 w-full rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 text-sm text-[var(--text-main)] placeholder:text-[var(--text-subtle)] focus:border-[var(--accent-primary)] focus:outline-none"
                  placeholder="Backend Engineering Opportunity / Technical Discussion"
                />
                @if (showError('subject')) {
                  <p role="alert" class="mt-1 text-xs text-[var(--status-error)]">
                    Please enter a short subject (at least 3 characters).
                  </p>
                }
              </div>

              <div>
                <label
                  for="contact-message"
                  class="mb-1.5 block text-xs font-medium text-[var(--text-muted)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows="4"
                  formControlName="message"
                  [attr.aria-invalid]="showError('message')"
                  class="w-full rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-3 text-sm text-[var(--text-main)] placeholder:text-[var(--text-subtle)] focus:border-[var(--accent-primary)] focus:outline-none"
                  placeholder="Share role details, project context, or questions..."
                ></textarea>
                @if (showError('message')) {
                  <p role="alert" class="mt-1 text-xs text-[var(--status-error)]">
                    Please include at least 15 characters describing your inquiry.
                  </p>
                }
              </div>

              @if (submitStatus().state === 'success') {
                <div
                  role="status"
                  class="flex items-start gap-2.5 rounded-[var(--radius-md)] border border-[var(--accent-border)] bg-[var(--accent-soft)] p-3 text-xs text-[var(--text-main)]"
                >
                  <lucide-icon
                    [img]="checkCircleIcon"
                    class="mt-0.5 shrink-0 text-[var(--accent-primary)]"
                    [size]="16"
                  />
                  <span>{{ submitStatusMessage() }}</span>
                </div>
              }

              @if (submitStatus().state === 'error') {
                <div
                  role="alert"
                  class="flex items-start gap-2.5 rounded-[var(--radius-md)] border border-[rgba(248,113,113,0.35)] bg-[rgba(248,113,113,0.08)] p-3 text-xs text-[var(--status-error)]"
                >
                  <lucide-icon [img]="alertIcon" class="mt-0.5 shrink-0" [size]="16" />
                  <span>{{ submitStatusMessage() }}</span>
                </div>
              }

              <button
                type="submit"
                [disabled]="submitStatus().state === 'loading'"
                class="hgv-tactile inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--accent-primary)] px-5 py-2 text-sm font-semibold text-[var(--text-on-accent)] transition-colors hover:bg-[var(--accent-primary-hover)] disabled:opacity-60 sm:w-auto"
              >
                @if (submitStatus().state === 'loading') {
                  <lucide-icon [img]="loaderIcon" class="animate-spin" [size]="16" />
                  <span>Sending...</span>
                } @else {
                  <lucide-icon [img]="sendIcon" [size]="16" />
                  <span>Send Message</span>
                }
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ContactSectionComponent {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly http = inject(HttpClient);
  private readonly config = inject(PORTFOLIO_CONFIG);
  private readonly toast = inject(ToastService);

  protected readonly profile = PROFILE_DATA;
  protected readonly copiedField = signal<'email' | 'phone' | null>(null);
  protected readonly submitStatus = signal<SubmitStatus>({ state: 'idle' });
  protected readonly submitted = signal(false);

  protected readonly contactForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', [Validators.required, Validators.minLength(3)]],
    message: ['', [Validators.required, Validators.minLength(15)]],
  });

  protected readonly mailIcon = Mail;
  protected readonly phoneIcon = Phone;
  protected readonly mapPinIcon = MapPin;
  protected readonly copyIcon = Copy;
  protected readonly checkIcon = Check;
  protected readonly linkedinIcon = Linkedin;
  protected readonly githubIcon = Github;
  protected readonly fileDownIcon = FileDown;
  protected readonly arrowUpRightIcon = ArrowUpRight;
  protected readonly checkCircleIcon = CheckCircle2;
  protected readonly alertIcon = AlertCircle;
  protected readonly loaderIcon = Loader2;
  protected readonly sendIcon = Send;

  protected showError(controlName: keyof typeof this.contactForm.controls): boolean {
    const control = this.contactForm.controls[controlName];
    return control.invalid && (control.touched || this.submitted());
  }

  protected submitStatusMessage(): string {
    const status = this.submitStatus();
    return status.state === 'success' || status.state === 'error' ? status.message : '';
  }

  protected async copyValue(field: 'email' | 'phone', value: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(value);
      this.copiedField.set(field);
      this.toast.show(
        field === 'email' ? 'Email copied to clipboard' : 'Phone copied to clipboard',
      );
      window.setTimeout(() => this.copiedField.set(null), 1800);
    } catch {
      this.copiedField.set(null);
    }
  }

  protected async onSubmit(): Promise<void> {
    this.submitted.set(true);
    this.contactForm.markAllAsTouched();

    if (this.contactForm.invalid) return;

    const endpoint = this.config.contactEndpoint.trim();
    if (!endpoint) {
      this.submitStatus.set({
        state: 'error',
        message:
          'Email delivery is not configured yet (contactEndpoint is empty). Configure a real email service endpoint in src/environments/ or copy the email address directly.',
      });
      return;
    }

    this.submitStatus.set({ state: 'loading' });

    try {
      await firstValueFrom(
        this.http.post(endpoint, this.contactForm.getRawValue(), {
          headers: { Accept: 'application/json' },
        }),
      );

      this.submitStatus.set({
        state: 'success',
        message: 'Your message has been delivered successfully. Thank you for reaching out.',
      });
      this.contactForm.reset();
      this.submitted.set(false);
    } catch (err) {
      const detail =
        err instanceof HttpErrorResponse
          ? `Delivery service returned HTTP ${err.status}.`
          : 'Unable to reach email service.';
      this.submitStatus.set({
        state: 'error',
        message: `Message could not be sent: ${detail}`,
      });
    }
  }
}
