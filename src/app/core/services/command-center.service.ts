import { DOCUMENT } from '@angular/common';
import { DestroyRef, Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { buildCommandItems } from '@core/data/commands.data';
import { PROFILE_DATA } from '@core/data/profile.data';
import { CommandGroup, CommandItem } from '@core/models/portfolio.model';
import { ResumeService } from './resume.service';
import { ScrollService } from './scroll.service';
import { ThemeService } from './theme.service';
import { ToastService } from './toast.service';

export interface CommandGroupBucket {
  readonly group: CommandGroup;
  readonly items: readonly CommandItem[];
}

const GROUP_ORDER: readonly CommandGroup[] = [
  'Sections',
  'Projects',
  'Experience',
  'Skills & Tech',
  'Actions',
  'Links',
];

function detectMacPlatform(): boolean {
  if (typeof navigator === 'undefined') return false;
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  const platform = nav.userAgentData?.platform || navigator.platform || navigator.userAgent || '';
  return /mac|iphone|ipad|ipod/i.test(platform);
}

@Injectable({ providedIn: 'root' })
export class CommandCenterService {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly themeService = inject(ThemeService);
  private readonly scrollService = inject(ScrollService);
  private readonly resumeService = inject(ResumeService);
  private readonly toast = inject(ToastService);

  private readonly allItems = buildCommandItems();
  private readonly _isOpen = signal(false);
  private readonly _query = signal('');
  private readonly _activeIndex = signal(0);
  private lastFocusedTrigger: HTMLElement | null = null;

  readonly isMacOS = detectMacPlatform();
  readonly shortcutLabel = this.isMacOS ? '⌘K' : 'Ctrl K';

  readonly isOpen = this._isOpen.asReadonly();
  readonly query = this._query.asReadonly();
  readonly activeIndex = this._activeIndex.asReadonly();

  readonly filteredItems = computed(() => {
    const q = this._query().trim().toLowerCase();
    if (!q) return this.allItems;

    return this.allItems.filter((item) => {
      const haystack =
        `${item.label} ${item.subtitle} ${item.group} ${item.keywords.join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });
  });

  readonly groupedItems = computed<readonly CommandGroupBucket[]>(() => {
    const visible = this.filteredItems();
    const buckets: CommandGroupBucket[] = [];

    for (const group of GROUP_ORDER) {
      const items = visible.filter((item) => item.group === group);
      if (items.length > 0) {
        buckets.push({ group, items });
      }
    }

    return buckets;
  });

  readonly flatVisible = computed<readonly CommandItem[]>(() =>
    this.groupedItems().flatMap((bucket) => bucket.items),
  );

  constructor() {
    if (typeof window !== 'undefined') {
      const listener = (event: KeyboardEvent): void => {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
          event.preventDefault();
          this.toggle();
          return;
        }

        if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey) {
          if (!this.isTypingTarget(event.target)) {
            event.preventDefault();
            this.open();
          }
          return;
        }

        if (event.key === 'Escape' && this._isOpen()) {
          event.preventDefault();
          this.close();
        }
      };

      window.addEventListener('keydown', listener);
      this.destroyRef.onDestroy(() => window.removeEventListener('keydown', listener));
    }
  }

  open(): void {
    const active = this.document.activeElement;
    this.lastFocusedTrigger = active instanceof HTMLElement ? active : null;
    this._query.set('');
    this._activeIndex.set(0);
    this._isOpen.set(true);
  }

  close(restoreFocus = true): void {
    if (!this._isOpen()) return;
    this._isOpen.set(false);

    if (restoreFocus && this.lastFocusedTrigger) {
      const trigger = this.lastFocusedTrigger;
      this.lastFocusedTrigger = null;
      window.setTimeout(() => {
        if (trigger.isConnected) {
          trigger.focus();
        }
      }, 0);
    }
  }

  toggle(): void {
    if (this._isOpen()) {
      this.close();
    } else {
      this.open();
    }
  }

  setQuery(value: string): void {
    this._query.set(value);
    this._activeIndex.set(0);
  }

  setActiveIndex(index: number): void {
    this._activeIndex.set(index);
  }

  moveSelection(delta: 1 | -1): void {
    const list = this.flatVisible();
    if (list.length === 0) return;
    this._activeIndex.update((current) => (current + delta + list.length) % list.length);
  }

  executeActive(): void {
    const item = this.flatVisible()[this._activeIndex()];
    if (item) {
      this.execute(item);
    }
  }

  execute(item: CommandItem, skipWindowOpen = false): void {
    this.close(item.actionType === 'action');

    switch (item.actionType) {
      case 'route':
        void this.router.navigateByUrl(item.target);
        return;
      case 'scroll':
        if (this.router.url.split('#')[0] !== '/') {
          void this.router.navigate(['/'], { state: { scrollTo: item.target } });
        } else {
          this.scrollService.scrollToSection(item.target);
        }
        return;
      case 'external':
        if (!skipWindowOpen) {
          this.document.defaultView?.open(item.target, '_blank', 'noopener,noreferrer');
        }
        return;
      case 'action':
        if (item.target === 'toggle-theme') {
          this.themeService.toggle();
        } else if (item.target === 'resume') {
          this.resumeService.triggerDownload();
        } else if (item.target === 'copy-email') {
          void this.copyEmailAction();
        }
        return;
    }
  }

  private async copyEmailAction(): Promise<void> {
    try {
      await navigator.clipboard?.writeText(PROFILE_DATA.email);
    } catch {
      // Fallback still notifies toast cleanly
    }
    this.toast.show('Copied');
  }

  private isTypingTarget(target: EventTarget | null): boolean {
    if (!(target instanceof HTMLElement)) return false;
    const tag = target.tagName.toLowerCase();
    return tag === 'input' || tag === 'textarea' || tag === 'select' || target.isContentEditable;
  }
}
