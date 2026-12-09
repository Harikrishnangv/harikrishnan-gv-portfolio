import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  effect,
  inject,
  viewChild,
} from '@angular/core';
import { CommandGroup, CommandItem } from '@core/models/portfolio.model';
import { CommandCenterService } from '@core/services/command-center.service';
import { HighlightMatchPipe } from '@shared/pipes/highlight-match.pipe';
import {
  ArrowRight,
  Briefcase,
  Code2,
  Copy,
  ExternalLink,
  FileDown,
  FolderGit2,
  Home,
  Linkedin,
  LucideAngularModule,
  LucideIconData,
  Mail,
  Search,
  Sparkles,
  User,
  X,
} from 'lucide-angular';

@Component({
  selector: 'hgv-command-palette',
  standalone: true,
  imports: [LucideAngularModule, HighlightMatchPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (commandService.isOpen()) {
      <div
        class="fixed inset-0 z-50 flex items-start justify-center px-0 pt-0 sm:px-4 sm:pt-[10vh]"
      >
        <button
          type="button"
          tabindex="-1"
          aria-label="Close command center backdrop"
          (click)="commandService.close()"
          class="fixed inset-0 bg-black/70 backdrop-blur-xs motion-reduce:backdrop-blur-none"
        ></button>

        <div
          #dialogPanel
          role="dialog"
          aria-modal="true"
          aria-label="HGV Command Center"
          (keydown)="onDialogKeyDown($event)"
          class="hgv-panel-in relative z-10 flex h-[100dvh] w-full flex-col overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-[var(--shadow-lg)] sm:block sm:h-auto sm:max-w-2xl sm:rounded-[var(--radius-xl)]"
        >
          <div class="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3.5">
            <lucide-icon
              [img]="searchIcon"
              class="h-5 w-5 shrink-0 text-[var(--accent-primary)]"
              [size]="20"
            />
            <input
              #searchInput
              type="search"
              [value]="commandService.query()"
              (input)="onQueryChange($event)"
              placeholder="Search sections, projects, skills..."
              aria-label="Search sections, projects, skills"
              [attr.aria-activedescendant]="activeItemId()"
              aria-controls="hgv-command-listbox"
              class="w-full rounded-[var(--radius-sm)] bg-transparent text-base text-[var(--text-main)] placeholder:text-[#A1A1AA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
            />
            <button
              type="button"
              (click)="commandService.close()"
              aria-label="Close command center"
              class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-main)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] motion-reduce:transition-none sm:h-8 sm:w-8"
            >
              <lucide-icon [img]="closeIcon" class="h-4 w-4" [size]="16" />
            </button>
          </div>

          <div
            id="hgv-command-listbox"
            role="listbox"
            aria-label="Command search results"
            class="flex-1 overflow-y-auto p-3 sm:max-h-[58vh]"
          >
            @if (commandService.flatVisible().length === 0) {
              <div class="flex flex-col items-center gap-3 py-14 text-center">
                <span
                  class="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--accent-primary)]"
                >
                  <lucide-icon [img]="searchIcon" [size]="20" />
                </span>
                <div class="space-y-1 px-4">
                  <p class="text-sm font-semibold text-[var(--text-main)]">No results</p>
                  <p class="text-xs text-[#C4C4CC]">
                    Nothing matched &ldquo;{{ commandService.query() }}&rdquo;. Try &ldquo;Spring
                    Boot&rdquo;, &ldquo;Healthcare&rdquo;, &ldquo;Zoondia&rdquo;, or
                    &ldquo;Resume&rdquo;.
                  </p>
                </div>
                <button
                  type="button"
                  (click)="commandService.setQuery('')"
                  class="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-4 py-1.5 text-xs font-medium text-[var(--accent-primary)] transition-colors hover:border-[var(--accent-border)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] motion-reduce:transition-none"
                >
                  Reset search
                </button>
              </div>
            } @else {
              @for (bucket of commandService.groupedItems(); track bucket.group) {
                <div class="mb-3 last:mb-0">
                  <div
                    class="px-2.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-[#A1A1AA]"
                  >
                    {{ bucket.group }}
                  </div>
                  <div class="space-y-1">
                    @for (item of bucket.items; track item.id) {
                      @let itemIndex = indexFor(item);
                      @let isActive = itemIndex === commandService.activeIndex();
                      @if (item.actionType === 'external') {
                        <a
                          [id]="item.id"
                          role="option"
                          [attr.aria-selected]="isActive"
                          [href]="item.target"
                          target="_blank"
                          rel="noopener noreferrer"
                          (mouseenter)="commandService.setActiveIndex(itemIndex)"
                          (click)="commandService.execute(item, true)"
                          [class]="optionRowClass(isActive)"
                        >
                          <div class="flex min-w-0 items-center gap-3">
                            <span
                              class="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-secondary)] sm:h-8 sm:w-8"
                            >
                              <lucide-icon
                                [img]="iconForItem(item)"
                                class="h-4 w-4 text-[var(--accent-primary)]"
                                [size]="16"
                              />
                            </span>
                            <div class="min-w-0">
                              <div class="truncate text-sm font-medium">
                                @for (
                                  seg of item.label | highlightMatch: commandService.query();
                                  track $index
                                ) {
                                  @if (seg.matched) {
                                    <mark
                                      class="rounded bg-[var(--accent-soft)] px-0.5 font-semibold text-[var(--accent-primary)]"
                                      >{{ seg.text }}</mark
                                    >
                                  } @else {
                                    <span>{{ seg.text }}</span>
                                  }
                                }
                              </div>
                              <div class="truncate text-xs text-[#C4C4CC]">
                                @for (
                                  seg of item.subtitle | highlightMatch: commandService.query();
                                  track $index
                                ) {
                                  @if (seg.matched) {
                                    <mark
                                      class="rounded bg-[var(--accent-soft)] px-0.5 font-semibold text-[var(--accent-primary)]"
                                      >{{ seg.text }}</mark
                                    >
                                  } @else {
                                    <span>{{ seg.text }}</span>
                                  }
                                }
                              </div>
                            </div>
                          </div>
                          <lucide-icon
                            [img]="externalLinkIcon"
                            [class]="arrowIconClass(isActive)"
                            [size]="16"
                          />
                        </a>
                      } @else {
                        <button
                          [id]="item.id"
                          role="option"
                          [attr.aria-selected]="isActive"
                          type="button"
                          (mouseenter)="commandService.setActiveIndex(itemIndex)"
                          (click)="commandService.execute(item)"
                          [class]="optionRowClass(isActive)"
                        >
                          <div class="flex min-w-0 items-center gap-3">
                            <span
                              class="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-secondary)] sm:h-8 sm:w-8"
                            >
                              <lucide-icon
                                [img]="iconForItem(item)"
                                class="h-4 w-4 text-[var(--accent-primary)]"
                                [size]="16"
                              />
                            </span>
                            <div class="min-w-0">
                              <div class="truncate text-sm font-medium">
                                @for (
                                  seg of item.label | highlightMatch: commandService.query();
                                  track $index
                                ) {
                                  @if (seg.matched) {
                                    <mark
                                      class="rounded bg-[var(--accent-soft)] px-0.5 font-semibold text-[var(--accent-primary)]"
                                      >{{ seg.text }}</mark
                                    >
                                  } @else {
                                    <span>{{ seg.text }}</span>
                                  }
                                }
                              </div>
                              <div class="truncate text-xs text-[#C4C4CC]">
                                @for (
                                  seg of item.subtitle | highlightMatch: commandService.query();
                                  track $index
                                ) {
                                  @if (seg.matched) {
                                    <mark
                                      class="rounded bg-[var(--accent-soft)] px-0.5 font-semibold text-[var(--accent-primary)]"
                                      >{{ seg.text }}</mark
                                    >
                                  } @else {
                                    <span>{{ seg.text }}</span>
                                  }
                                }
                              </div>
                            </div>
                          </div>
                          <lucide-icon
                            [img]="arrowIcon"
                            [class]="arrowIconClass(isActive)"
                            [size]="16"
                          />
                        </button>
                      }
                    }
                  </div>
                </div>
              }
            }
          </div>

          <div
            class="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] bg-[var(--bg-secondary)] px-4 py-2.5 text-[11px] text-[#C4C4CC]"
          >
            <div class="flex items-center gap-3">
              <span>
                <kbd class="rounded border border-[var(--border-hairline)] px-1 py-0.5 font-mono"
                  >↑↓</kbd
                >
                Navigate
              </span>
              <span>
                <kbd class="rounded border border-[var(--border-hairline)] px-1 py-0.5 font-mono"
                  >Enter</kbd
                >
                Select
              </span>
              <span>
                <kbd class="rounded border border-[var(--border-hairline)] px-1 py-0.5 font-mono"
                  >Esc</kbd
                >
                Close
              </span>
            </div>
            <div class="flex items-center gap-3">
              <span class="hidden sm:inline">
                <kbd class="rounded border border-[var(--border-hairline)] px-1 py-0.5 font-mono">{{
                  commandService.shortcutLabel
                }}</kbd>
                Toggle
              </span>
              <span class="font-mono text-[var(--accent-primary)]">HGV Command Center</span>
            </div>
          </div>
        </div>
      </div>
    }
  `,
})
export class CommandPaletteComponent {
  protected readonly commandService = inject(CommandCenterService);
  private readonly searchInput = viewChild<ElementRef<HTMLInputElement>>('searchInput');
  private readonly dialogPanel = viewChild<ElementRef<HTMLElement>>('dialogPanel');

  protected readonly searchIcon = Search;
  protected readonly closeIcon = X;
  protected readonly arrowIcon = ArrowRight;
  protected readonly externalLinkIcon = ExternalLink;

  constructor() {
    effect(() => {
      if (this.commandService.isOpen()) {
        window.setTimeout(() => this.searchInput()?.nativeElement.focus(), 10);
      }
    });
  }

  protected activeItemId(): string | null {
    return this.commandService.flatVisible()[this.commandService.activeIndex()]?.id ?? null;
  }

  protected onQueryChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.commandService.setQuery(target.value);
  }

  protected onDialogKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      event.preventDefault();
      this.commandService.close();
      return;
    }

    if (event.key === 'Tab') {
      this.trapFocus(event);
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.commandService.moveSelection(1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.commandService.moveSelection(-1);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      this.commandService.executeActive();
    }
  }

  protected indexFor(item: CommandItem): number {
    return this.commandService.flatVisible().findIndex((entry) => entry.id === item.id);
  }

  protected optionRowClass(isActive: boolean): string {
    return (
      'flex min-h-[52px] w-full items-center justify-between gap-3 rounded-[var(--radius-md)] px-3 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] motion-reduce:transition-none sm:min-h-0 sm:py-2.5 ' +
      (isActive
        ? 'bg-[var(--accent-soft)] text-[var(--text-main)] ring-1 ring-[var(--accent-border)]'
        : 'text-[var(--text-main)] hover:bg-[var(--bg-elevated)]')
    );
  }

  protected arrowIconClass(isActive: boolean): string {
    return (
      'h-4 w-4 shrink-0 transition-transform motion-reduce:transition-none motion-reduce:translate-x-0 ' +
      (isActive ? 'translate-x-0.5 text-[var(--accent-primary)]' : 'text-[#A1A1AA]')
    );
  }

  protected iconForItem(item: CommandItem): LucideIconData {
    if (item.group === 'Sections') {
      switch (item.target) {
        case 'hero':
          return Home;
        case 'work':
          return Briefcase;
        case 'about':
          return Code2;
        case 'experience':
          return User;
        case 'contact':
          return Mail;
      }
    }

    if (item.id === 'act-copy-email') return Copy;
    if (item.target === 'resume') return FileDown;
    if (item.id === 'act-linkedin') return Linkedin;

    return this.groupIcon(item.group);
  }

  private trapFocus(event: KeyboardEvent): void {
    const panel = this.dialogPanel()?.nativeElement;
    if (!panel) return;

    const focusables = Array.from(
      panel.querySelectorAll<HTMLElement>(
        'input:not([disabled]), button:not([disabled]):not([tabindex="-1"]), a[href]:not([tabindex="-1"])',
      ),
    );
    if (focusables.length === 0) return;

    const first = focusables[0]!;
    const last = focusables[focusables.length - 1]!;
    const current = document.activeElement;

    if (event.shiftKey && current === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && current === last) {
      event.preventDefault();
      first.focus();
    }
  }

  private groupIcon(group: CommandGroup): LucideIconData {
    switch (group) {
      case 'Sections':
        return Home;
      case 'Projects':
        return FolderGit2;
      case 'Experience':
        return Briefcase;
      case 'Skills & Tech':
        return Code2;
      case 'Actions':
        return Sparkles;
      case 'Links':
        return ExternalLink;
    }
  }
}
