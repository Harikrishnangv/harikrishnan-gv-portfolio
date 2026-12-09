import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { ToastService } from '@core/services/toast.service';
import { Check, Copy, LucideAngularModule } from 'lucide-angular';

interface CodeToken {
  readonly text: string;
  readonly className: string;
}

const JAVA_KEYWORDS = new Set([
  'public',
  'private',
  'class',
  'interface',
  'extends',
  'implements',
  'return',
  'final',
  'new',
  'if',
  'else',
  'throws',
  'void',
  'SELECT',
  'FROM',
  'JOIN',
  'FETCH',
  'WHERE',
  'AND',
]);

@Component({
  selector: 'hgv-code-block',
  standalone: true,
  imports: [LucideAngularModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-hairline)] bg-[var(--bg-code)] text-[#E2E8F0]"
    >
      <div class="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <div class="flex items-center gap-2">
          <span class="font-mono text-xs font-medium text-[#A5B3C2]">{{ title() }}</span>
          <span
            class="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] uppercase text-[#79B66B]"
          >
            {{ language() }}
          </span>
        </div>
        <button
          type="button"
          (click)="copyCode()"
          [attr.aria-label]="'Copy ' + title()"
          class="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-white/15 px-2.5 py-1 text-xs text-[#CBD5E1] transition-colors hover:border-[#79B66B] hover:text-white"
        >
          @if (copied()) {
            <lucide-icon [img]="checkIcon" class="h-3.5 w-3.5 text-[#79B66B]" [size]="14" />
            <span>Copied</span>
          } @else {
            <lucide-icon [img]="copyIcon" class="h-3.5 w-3.5" [size]="14" />
            <span>Copy</span>
          }
        </button>
      </div>
      <pre
        class="overflow-x-auto p-4 text-xs leading-6 sm:text-[13px]"
      ><code>@for (lineTokens of tokenizedLines(); track $index) {<div class="table-row"><span class="table-cell select-none pr-4 text-right text-[#64748B]">{{ $index + 1 }}</span><span class="table-cell whitespace-pre">@for (token of lineTokens; track $index) {<span [class]="token.className">{{ token.text }}</span>}</span></div>}</code></pre>
    </div>
  `,
})
export class CodeBlockComponent {
  private readonly toast = inject(ToastService);

  readonly title = input.required<string>();
  readonly language = input<'java' | 'json' | 'sql'>('java');
  readonly code = input.required<string>();

  protected readonly copied = signal(false);
  protected readonly checkIcon = Check;
  protected readonly copyIcon = Copy;

  protected readonly tokenizedLines = computed<readonly (readonly CodeToken[])[]>(() => {
    const lang = this.language();
    return this.code()
      .split('\n')
      .map((line) => this.tokenizeLine(line, lang));
  });

  protected async copyCode(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.code());
      this.copied.set(true);
      this.toast.show(`Copied ${this.title()} to clipboard`);
      window.setTimeout(() => this.copied.set(false), 1800);
    } catch {
      this.copied.set(false);
    }
  }

  private tokenizeLine(line: string, language: 'java' | 'json' | 'sql'): readonly CodeToken[] {
    const tokenRegex =
      language === 'json'
        ? /("(?:\\.|[^"\\])*")|(\b(?:true|false|null)\b)|(\b\d+(?:\.\d+)?\b)/g
        : /(@[A-Za-z_][A-Za-z0-9_]*)|("(?:\\.|[^"\\])*")|(\b[A-Za-z_][A-Za-z0-9_]*\b)|(\b\d+(?:\.\d+)?\b)/g;

    const tokens: CodeToken[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = tokenRegex.exec(line)) !== null) {
      if (match.index > lastIndex) {
        tokens.push({ text: line.slice(lastIndex, match.index), className: '' });
      }

      const token = match[0];
      let className = 'text-[#E2E8F0]';

      if (token.startsWith('@')) {
        className = 'text-[#79B66B]';
      } else if (token.startsWith('"')) {
        className = 'text-[#A7F3D0]';
      } else if (
        JAVA_KEYWORDS.has(token) ||
        token === 'true' ||
        token === 'false' ||
        token === 'null'
      ) {
        className = 'text-[#7DD3FC] font-medium';
      } else if (/^\d/.test(token)) {
        className = 'text-[#FCD34D]';
      } else if (/^[A-Z][A-Za-z0-9_]*$/.test(token)) {
        className = 'text-[#C4B5FD]';
      }

      tokens.push({ text: token, className });
      lastIndex = match.index + token.length;
    }

    if (lastIndex < line.length) {
      tokens.push({ text: line.slice(lastIndex), className: '' });
    }

    return tokens.length > 0 ? tokens : [{ text: ' ', className: '' }];
  }
}
