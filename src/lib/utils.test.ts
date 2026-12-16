import { normalizeText, stripTags } from '$lib/utils';
import { describe, expect, it } from 'vitest';

describe('normalizeText', () => {
  it('gives the same text for a Markdown line break and a space', () => {
    expect(normalizeText(' eine Zeile\nund noch eine ')).toBe('eine Zeile und noch eine');
  });
});

describe('stripTags', () => {
  it('removes tags and decodes the characters that Svelte escapes', () => {
    expect(normalizeText(stripTags('<p>Schwert &amp; Schild &lt;3</p>'))).toBe(
      'Schwert & Schild <3',
    );
  });
});
