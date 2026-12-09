import { DestroyRef, Directive, ElementRef, NgZone, OnInit, inject } from '@angular/core';

/**
 * Updates `--mx` and `--my` CSS custom properties outside Angular's zone
 * so pointer-tracking radial spotlight glow causes zero change detection cycles.
 */
@Directive({
  selector: '[hgvSpotlightSurface]',
  standalone: true,
  host: {
    class: 'hgv-spotlight',
  },
})
export class SpotlightSurfaceDirective implements OnInit {
  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly ngZone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    const host = this.elementRef.nativeElement;

    this.ngZone.runOutsideAngular(() => {
      const onPointerMove = (event: PointerEvent): void => {
        const rect = host.getBoundingClientRect();
        host.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        host.style.setProperty('--my', `${event.clientY - rect.top}px`);
      };

      host.addEventListener('pointermove', onPointerMove, { passive: true });
      this.destroyRef.onDestroy(() => host.removeEventListener('pointermove', onPointerMove));
    });
  }
}
