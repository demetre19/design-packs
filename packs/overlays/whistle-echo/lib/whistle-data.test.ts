import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_SYSTEM_REGISTRY,
  SYSTEM_REGISTRY,
  SYSTEM_TOKENS,
  WHISTLE_FACTS,
  type ComponentFolder,
  type ExtendedFolder,
} from './whistle-data';
import {ARCHIVE_ENTRIES, ARTICLE_PARAGRAPHS} from './whistle-editorial';

test('registry defines exact 52 numbered components across all 16 base folders', () => {
  assert.equal(SYSTEM_REGISTRY.length, 52);

  const ids = new Set(SYSTEM_REGISTRY.map((c) => c.id));
  assert.equal(ids.size, 52);

  const expectedCounts: Record<ComponentFolder, number> = {
    heroes: 5,
    features: 5,
    pricing: 3,
    testimonials: 3,
    blogcards: 4,
    ctas: 4,
    footers: 3,
    navbars: 5,
    contactforms: 3,
    faqs: 3,
    stats: 3,
    gallery: 3,
    team: 2,
    logos: 2,
    modal: 2,
    auth: 2,
  };

  for (const [folder, count] of Object.entries(expectedCounts)) {
    const actual = SYSTEM_REGISTRY.filter((c) => c.folder === folder).length;
    assert.equal(actual, count, `Expected ${count} components in ${folder}, got ${actual}`);
  }
});

test('full system defines exact 117 components across 21 folders and all 6 Echoes', () => {
  assert.equal(ALL_SYSTEM_REGISTRY.length, 117);
  const allIds = new Set(ALL_SYSTEM_REGISTRY.map((c) => c.id));
  assert.equal(allIds.size, 117);

  const extendedCounts: Record<ExtendedFolder, number> = {
    heroes: 5,
    features: 5,
    pricing: 3,
    testimonials: 3,
    blogcards: 4,
    ctas: 4,
    footers: 3,
    navbars: 5,
    contactforms: 3,
    faqs: 3,
    stats: 3,
    gallery: 3,
    team: 2,
    logos: 2,
    modal: 2,
    auth: 2,
    content: 15,
    cards: 15,
    ui: 15,
    blogarchives: 10,
    blogposts: 10,
  };

  for (const [folder, count] of Object.entries(extendedCounts)) {
    const actual = ALL_SYSTEM_REGISTRY.filter((c) => c.folder === folder).length;
    assert.equal(actual, count, `Expected ${count} components in ${folder}, got ${actual}`);
  }

  const echoes = new Set(ALL_SYSTEM_REGISTRY.map((c) => c.echo));
  assert.equal(echoes.size, 6);
  assert.equal(SYSTEM_TOKENS.accent, '#166F64');
  assert.equal(SYSTEM_TOKENS.fontFamily, 'Plus Jakarta Sans');
  assert.equal(WHISTLE_FACTS.founded, 2014);
  assert.equal(ARCHIVE_ENTRIES.length, 9);
  assert.equal(ARTICLE_PARAGRAPHS.length, 5);
});

