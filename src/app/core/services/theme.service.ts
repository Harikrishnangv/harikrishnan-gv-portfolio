import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { ThemeMode } from '@core/models/portfolio.model';

const STORAGE_KEY = 'hgv-theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly _theme = signal<ThemeMode>(this.readInitialTheme());

  readonly theme = this._theme.asReadonly();
  readonly isDark = computed(() => this._theme() === 'dark');

  constructor() {
    effect(() => {
      const active = this._theme();
      const root = this.document.documentElement;
      root.setAttribute('data-theme', active);

      const meta = this.document.querySelector('meta[name="theme-color"]');
      if (meta) {
        meta.setAttribute('content', active === 'light' ? '#F6F8FA' : '#071321');
      }

      try {
        window.localStorage.setItem(STORAGE_KEY, active);
      } catch {
        // Ignore storage errors in restricted environments.
      }
    });
  }

  toggle(): void {
    this._theme.update((current) => (current === 'dark' ? 'light' : 'dark'));
  }

  setTheme(mode: ThemeMode): void {
    this._theme.set(mode);
  }

  private readInitialTheme(): ThemeMode {
    if (typeof window === 'undefined') return 'dark';
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
    } catch {
      // Ignore storage read failures.
    }
    return 'dark';
  }
}
