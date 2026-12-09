import { Pipe, PipeTransform } from '@angular/core';
import { HighlightSegment } from '@core/models/portfolio.model';

/** Splits text into plain and matched segments for XSS-safe query highlighting. */
@Pipe({
  name: 'highlightMatch',
  standalone: true,
  pure: true,
})
export class HighlightMatchPipe implements PipeTransform {
  transform(text: string, query: string): readonly HighlightSegment[] {
    const trimmed = query.trim();
    if (!trimmed) {
      return [{ text, matched: false }];
    }

    const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(${escaped})`, 'gi');
    const parts = text.split(regex);
    const lowerQuery = trimmed.toLowerCase();

    return parts
      .filter((part) => part.length > 0)
      .map((part) => ({
        text: part,
        matched: part.toLowerCase() === lowerQuery,
      }));
  }
}
