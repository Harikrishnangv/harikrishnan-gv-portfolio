import { DestroyRef, Directive, ElementRef, NgZone, OnInit, inject } from '@angular/core';

/**
 * Observes section entry outside Angular's zone and toggles `.is-revealed`
 * once, respecting `prefers-reduced-motion`.
 */
@Directive({
  selector: '[hgvRevealOnScroll]',
  standalone: true,
  host: {
    class: 'hgv-reveal',
  },
})
export class RevealOnScrollDirective implements OnInit {
  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly ngZone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    const host = this.elementRef.nativeElement;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      host.classList.add('is-revealed');
      return;
    }

    this.ngZone.runOutsideAngular(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              host.classList.add('is-revealed');
              observer.disconnect();
              break;
            }
          }
        },
        { threshold: 0.04 },
      );

      observer.observe(host);
      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
