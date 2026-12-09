import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from '@layout/footer/footer.component';
import { HeaderComponent } from '@layout/header/header.component';
import { CommandPaletteComponent } from '@shared/components/command-palette/command-palette.component';
import { ResumeModalComponent } from '@shared/components/resume-modal/resume-modal.component';
import { ToastContainerComponent } from '@shared/components/toast/toast.component';

@Component({
  selector: 'hgv-root',
  standalone: true,
  imports: [
    RouterOutlet,
    HeaderComponent,
    FooterComponent,
    CommandPaletteComponent,
    ResumeModalComponent,
    ToastContainerComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex min-h-screen flex-col bg-[var(--bg-primary)] text-[var(--text-main)]">
      <a href="#main-content" class="skip-link">Skip to main content</a>

      <hgv-header />

      <main id="main-content" class="flex-1">
        <router-outlet />
      </main>

      <hgv-footer />
      <hgv-command-palette />
      <hgv-resume-modal />
      <hgv-toast-container />
    </div>
  `,
})
export class AppComponent {}
