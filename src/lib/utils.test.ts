import { escapeRegExp, normalizeText, stripTags } from '$lib/utils';
import { describe, expect, it } from 'vitest';

describe('normalizeText', () => {
  it('gives the same text for a Markdown line break and a space', () => {
    expect(normalizeText(' eine Zeile\nund noch eine ')).toBe('eine Zeile und noch eine');
  });
});

describe('escapeRegExp', () => {
  it('makes a search term match only itself', () => {
    const term = 'a.b (c) [d] {e} f+g? h*i ^j$ k|l \\m';
    expect(new RegExp(escapeRegExp(term)).exec(term)?.[0]).toBe(term);
    expect(new RegExp(escapeRegExp('a.b')).test('axb')).toBe(false);
  });
});

describe('stripTags', () => {
  it('removes tags and decodes the characters that Svelte escapes', () => {
    expect(normalizeText(stripTags('<p>Schwert &amp; Schild &lt;3</p>'))).toBe(
      'Schwert & Schild <3',
    );
  });
});
