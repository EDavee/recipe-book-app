import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'wordLimit',
  standalone: true,
})
export class WordLimitPipe implements PipeTransform {
  /**
   * @description Retreives the first X number of words from the text
   * @param value The input value (recipe description).
   * @param limit The maximum number of words.
   * @returns The piped string.
   */
  transform(value: string, limit: number = 3): string {
    if (!value) {
      return '';
    }

    const words = value.trim().split(/\s+/);

    const limitedWords = words.slice(0, limit);

    return limitedWords.join(' ') + '...';
  }
}
