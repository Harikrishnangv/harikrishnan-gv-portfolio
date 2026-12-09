import { DestroyRef, Injectable, NgZone, inject, signal } from '@angular/core';

const TRACKED_SECTIONS = ['hero', 'work', 'about', 'experience', 'contact'] as const;

@Injectable({ providedIn: 'root' })
export class ActiveSectionService {
  private readonly ngZone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);

  private readonly _activeSection = signal<string>('hero');
  readonly activeSection = this._activeSection.asReadonly();

  private rafId: number | null = null;
  private scrollListener: (() => void) | null = null;
  private resizeListener: (() => void) | null = null;

  observePage(): void {
    this.disconnect();
    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    this.updateActiveSection();

    this.ngZone.runOutsideAngular(() => {
      const scheduleUpdate = (): void => {
        if (this.rafId !== null) return;
        this.rafId = window.requestAnimationFrame(() => {
          this.rafId = null;
          this.updateActiveSection();
        });
      };

      this.scrollListener = scheduleUpdate;
      this.resizeListener = scheduleUpdate;

      window.addEventListener('scroll', this.scrollListener, { passive: true });
      window.addEventListener('resize', this.resizeListener, { passive: true });
    });

    this.destroyRef.onDestroy(() => this.disconnect());
  }

  disconnect(): void {
    if (typeof window === 'undefined') return;

    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.scrollListener) {
      window.removeEventListener('scroll', this.scrollListener);
      this.scrollListener = null;
    }
    if (this.resizeListener) {
      window.removeEventListener('resize', this.resizeListener);
      this.resizeListener = null;
    }
  }

  private updateActiveSection(): void {
    if (window.scrollY <= 40) {
      this.setActive('hero');
      return;
    }

    const doc = document.documentElement;
    if (
      window.innerHeight + window.scrollY >= doc.scrollHeight - 24 &&
      document.getElementById('contact')
    ) {
      this.setActive('contact');
      return;
    }

    const anchorY = window.innerHeight * 0.35;
    const sections: { id: string; top: number }[] = [];
    for (const id of TRACKED_SECTIONS) {
      const el = document.getElementById(id);
      if (el) {
        sections.push({ id, top: el.getBoundingClientRect().top });
      }
    }
    sections.sort((a, b) => a.top - b.top);

    if (sections.length === 0) return;

    let currentId = sections[0]!.id;
    for (const section of sections) {
      if (section.top <= anchorY) {
        currentId = section.id;
      }
    }

    this.setActive(currentId);
  }

  private setActive(id: string): void {
    if (this._activeSection() === id) return;
    this.ngZone.run(() => this._activeSection.set(id));
  }
}
