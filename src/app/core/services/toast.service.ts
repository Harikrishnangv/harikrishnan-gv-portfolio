import { Injectable, signal } from '@angular/core';

export interface ToastMessage {
  readonly id: number;
  readonly text: string;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private nextId = 1;
  private readonly _toasts = signal<readonly ToastMessage[]>([]);

  readonly toasts = this._toasts.asReadonly();

  show(text: string, durationMs = 2400): void {
    const id = this.nextId++;
    this._toasts.update((list) => [...list, { id, text }]);

    if (typeof window !== 'undefined') {
      window.setTimeout(() => this.dismiss(id), durationMs);
    }
  }

  dismiss(id: number): void {
    this._toasts.update((list) => list.filter((item) => item.id !== id));
  }
}
