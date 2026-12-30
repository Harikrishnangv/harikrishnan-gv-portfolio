import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { DeferBlockBehavior, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AppComponent } from '@app/app.component';
import { APP_ROUTES } from '@app/app.routes';
import { PROJECTS_DATA } from '@core/data/projects.data';
import { ActiveSectionService } from '@core/services/active-section.service';
import { CommandCenterService } from '@core/services/command-center.service';
import { ThemeService } from '@core/services/theme.service';
import { ContactSectionComponent } from '@features/home/sections/contact-section/contact-section.component';
import { ExperienceSectionComponent } from '@features/home/sections/experience-section/experience-section.component';
import { HeroSectionComponent } from '@features/home/sections/hero-section/hero-section.component';
import { ProjectsSectionComponent } from '@features/home/sections/projects-section/projects-section.component';
import { SkillsSectionComponent } from '@features/home/sections/skills-section/skills-section.component';
import { ArchitectureExplorerComponent } from '@features/project-detail/components/architecture-explorer/architecture-explorer.component';
import { FooterComponent } from '@layout/footer/footer.component';
import { HeaderComponent } from '@layout/header/header.component';
import { beforeEach, describe, expect, it, vi } from 'vitest';

describe('HGV Angular Portfolio Integration Suite', () => {
  beforeEach(async () => {
    window.localStorage.clear();
    document.documentElement.setAttribute('data-theme', 'dark');

    await TestBed.configureTestingModule({
      imports: [
        AppComponent,
        HeaderComponent,
        FooterComponent,
        HeroSectionComponent,
        ProjectsSectionComponent,
        SkillsSectionComponent,
        ExperienceSectionComponent,
        ContactSectionComponent,
        ArchitectureExplorerComponent,
      ],
      providers: [provideRouter(APP_ROUTES), provideHttpClient(), provideHttpClientTesting()],
      deferBlockBehavior: DeferBlockBehavior.Playthrough,
    }).compileComponents();
  });

  it('renders the hero status badge, headline, proof row, tech chips, exploring line, and copy email feedback', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    const fixture = TestBed.createComponent(HeroSectionComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.textContent).toContain('Open to Java Backend Developer roles');
    const h1Text = (el.querySelector('h1')?.textContent ?? '').replace(/\s+/g, ' ').trim();
    expect(h1Text).toContain('I engineer reliable Java & Spring Boot backend systems.');
    expect(el.textContent).toContain('View Projects');
    expect(el.textContent).toContain('Resume (PDF)');
    expect(el.textContent).toContain('Zoondia Software');
    expect(el.textContent).toContain('Junior Software Engineer');
    expect(el.textContent).toContain('Jul 2025 – Nov 2026');
    expect(el.textContent).toContain('2 healthcare platforms');
    expect(el.textContent).toContain('Payments, SMS & shipping');
    expect(el.textContent).toContain('Spring Security (JWT)');
    expect(el.textContent).toContain('Currently exploring:');
    expect(el.textContent).toContain('Java Backend Developer');
    expect(el.textContent).toContain('Kanniyakumari, Tamil Nadu');

    const activeDot = el.querySelector(
      'nav[aria-label="Section navigation"] button[aria-current="true"]',
    );
    expect(activeDot?.getAttribute('aria-label')).toBe('Jump to Intro');

    const img = el.querySelector('img');
    expect(img?.getAttribute('width')).toBe('836');
    expect(img?.getAttribute('height')).toBe('1080');

    const copyBtn = Array.from(el.querySelectorAll('button')).find((btn) =>
      btn.textContent?.includes('Copy Email'),
    );
    expect(copyBtn).toBeDefined();
    copyBtn?.click();
    await Promise.resolve();
    fixture.detectChanges();

    expect(writeText).toHaveBeenCalledWith('harigvkrishna208@gmail.com');
    expect(el.textContent).toContain('Copied \u2713');
    expect(el.querySelector('[aria-live="polite"]')?.textContent).toContain(
      'harigvkrishna208@gmail.com copied to clipboard',
    );
  });

  it('renders minimalist floating navbar anchors and 40px search icon button with tooltip', () => {
    const commandService = TestBed.inject(CommandCenterService);
    const fixture = TestBed.createComponent(HeaderComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    for (const label of ['Work', 'Experience', 'About', 'Contact', "Let's Talk"]) {
      expect(el.textContent).toContain(label);
    }

    const searchBtn = el.querySelector('button[aria-label="Open search"]');
    expect(searchBtn).not.toBeNull();
    expect(searchBtn?.getAttribute('title')).toBe(`Search (${commandService.shortcutLabel})`);
    expect(el.textContent).toContain(`Search (${commandService.shortcutLabel})`);
  });

  it('toggles theme and persists preference in localStorage', () => {
    const themeService = TestBed.inject(ThemeService);
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();

    expect(themeService.theme()).toBe('dark');
    themeService.toggle();
    TestBed.flushEffects();

    expect(themeService.theme()).toBe('light');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(window.localStorage.getItem('hgv-theme')).toBe('light');
  });

  it('opens Command Center, verifies Actions, filters items, shows No results, and closes cleanly', async () => {
    const commandService = TestBed.inject(CommandCenterService);
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();

    commandService.open();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    const dialog = root.querySelector('[role="dialog"][aria-label="HGV Command Center"]');
    expect(dialog).not.toBeNull();
    expect(dialog?.textContent).toContain('Healthcare CRM and E-commerce backend projects');
    expect(dialog?.textContent).toContain('Copy email');
    expect(dialog?.textContent).toContain('Download resume');
    expect(dialog?.textContent).toContain('Open LinkedIn');

    const input = dialog?.querySelector('input') as HTMLInputElement | null;
    expect(input?.getAttribute('placeholder')).toBe('Search sections, projects, skills...');
    expect(input?.getAttribute('aria-activedescendant')).toBe('sec-home');

    commandService.setQuery('zzzz-no-match');
    fixture.detectChanges();
    expect(dialog?.textContent).toContain('No results');

    commandService.setQuery('Healthcare CRM');
    fixture.detectChanges();
    expect(commandService.flatVisible().some((i) => i.label === 'Healthcare CRM Platform')).toBe(
      true,
    );

    commandService.close();
    fixture.detectChanges();
    expect(commandService.isOpen()).toBe(false);
  });

  it('renders 2 healthcare work cards, bullets, private badge, and expandable Architecture overview', () => {
    const fixture = TestBed.createComponent(ProjectsSectionComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.textContent).toContain("Backend systems I've built for a US healthcare client");

    const cards = Array.from(el.querySelectorAll('article.hgv-card'));
    expect(cards.length).toBe(2);
    expect(el.textContent).toContain('Healthcare CRM Platform');
    expect(el.textContent).toContain('Healthcare E-commerce Platform');
    expect(el.textContent).toContain('Junior Software Engineer at Zoondia Software');
    expect(el.textContent).toContain('Private client project');
    expect(el.textContent).not.toContain('Bento');

    const archBtn = cards[0]?.querySelector('button[aria-expanded]') as HTMLButtonElement | null;
    expect(archBtn?.getAttribute('aria-expanded')).toBe('false');
    archBtn?.click();
    fixture.detectChanges();

    expect(archBtn?.getAttribute('aria-expanded')).toBe('true');
    expect(cards[0]?.textContent).toContain('Spring Boot microservices');
    expect(cards[0]?.textContent).toContain('Simplified overview');
  });

  it('renders 3 capability pillars and toggles active state on click', () => {
    const fixture = TestBed.createComponent(SkillsSectionComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    const pillars = Array.from(el.querySelectorAll('button.hgv-card'));
    expect(pillars.length).toBe(3);
    expect(el.textContent).toContain('Backend & APIs');
    expect(el.textContent).toContain('Data & Persistence');
    expect(el.textContent).toContain('Security, Cloud & Craft');

    const dataPillar = pillars[1] as HTMLButtonElement;
    expect(dataPillar.getAttribute('aria-pressed')).toBe('false');
    dataPillar.click();
    fixture.detectChanges();
    expect(dataPillar.getAttribute('aria-pressed')).toBe('true');
  });

  it('renders Zoondia experience and verified B.E. CGPA in the timeline', () => {
    const fixture = TestBed.createComponent(ExperienceSectionComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.textContent).toContain('Zoondia Software Pvt. Ltd.');
    expect(el.textContent).toContain('July 2025 — November 2026');
    expect(el.textContent).toContain('B.E. Computer Science and Engineering');
    expect(el.textContent).toContain('8.05/10');
  });

  it('selects architecture layers on the project detail explorer', () => {
    const fixture = TestBed.createComponent(ArchitectureExplorerComponent);
    const project = PROJECTS_DATA[0]!;
    fixture.componentRef.setInput('projectTitle', project.title);
    fixture.componentRef.setInput('illustrative', project.architectureIllustrative);
    fixture.componentRef.setInput('illustrativeNote', project.architectureNote);
    fixture.componentRef.setInput('nodes', project.architectureNodes);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    const authTab = Array.from(el.querySelectorAll('[role="tab"]')).find((tab) =>
      tab.textContent?.includes('Authentication'),
    ) as HTMLButtonElement | undefined;

    authTab?.click();
    fixture.detectChanges();

    expect(authTab?.getAttribute('aria-selected')).toBe('true');
    expect(el.textContent).toContain('Stateless JWT');
  });

  it('validates contact form, renders closing CTA, and refuses fake success', async () => {
    const fixture = TestBed.createComponent(ContactSectionComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.textContent).toContain("Have a project in mind? Let's build it.");

    const form = el.querySelector('form');
    form?.dispatchEvent(new Event('submit'));
    fixture.detectChanges();

    expect(el.textContent).toContain('Please enter at least 2 characters.');
    expect(el.textContent).toContain('Please enter a valid email address.');

    const comp = fixture.componentInstance as unknown as {
      contactForm: { setValue: (v: Record<string, string>) => void };
      onSubmit: () => Promise<void>;
    };
    comp.contactForm.setValue({
      name: 'Recruiter Test',
      email: 'recruiter@example.com',
      subject: 'Java Backend Role',
      message: 'Interested in discussing Spring Boot backend opportunities with your team.',
    });
    await comp.onSubmit();
    fixture.detectChanges();

    expect(el.textContent).toContain('Email delivery is not configured yet');
  });

  it('renders IST local time indicator in the footer', () => {
    const commandService = TestBed.inject(CommandCenterService);
    const fixture = TestBed.createComponent(FooterComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.textContent).toContain('Kanniyakumari, Tamil Nadu · IST');
    expect(el.textContent).toContain(`${commandService.shortcutLabel} Command Menu`);
  });

  it('tracks active section cleanly and always selects hero at top of page', () => {
    const activeSectionService = TestBed.inject(ActiveSectionService);
    const heroEl = document.createElement('section');
    heroEl.id = 'hero';
    heroEl.getBoundingClientRect = () => ({ top: 0 }) as DOMRect;
    const workEl = document.createElement('section');
    workEl.id = 'work';
    workEl.getBoundingClientRect = () => ({ top: 150 }) as DOMRect;
    document.body.append(heroEl, workEl);

    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });
    activeSectionService.observePage();
    expect(activeSectionService.activeSection()).toBe('hero');

    Object.defineProperty(window, 'scrollY', { value: 800, configurable: true });
    heroEl.getBoundingClientRect = () => ({ top: -700 }) as DOMRect;
    workEl.getBoundingClientRect = () => ({ top: 80 }) as DOMRect;
    window.dispatchEvent(new Event('scroll'));
    // Trigger rAF synchronously/flush
    return new Promise<void>((resolve) => {
      window.requestAnimationFrame(() => {
        expect(activeSectionService.activeSection()).toBe('work');

        Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });
        window.dispatchEvent(new Event('scroll'));
        window.requestAnimationFrame(() => {
          expect(activeSectionService.activeSection()).toBe('hero');
          activeSectionService.disconnect();
          heroEl.remove();
          workEl.remove();
          resolve();
        });
      });
    });
  });
});
