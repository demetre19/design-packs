import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SYSTEM_CATEGORIES,
  SYSTEM_COMPONENTS,
  filterSystemComponents,
} from './design-system-registry';
import { BRAND, SERVICES, STATS } from './whistle-brand';
import { ARCHIVE_ENTRIES, LONGFORM_PARAGRAPHS } from './editorial-data';

test('covers all 21 categories and all 117 unique components across Prompts 1-5 + mega menus', () => {
  assert.equal(SYSTEM_CATEGORIES.length, 21);
  assert.equal(SYSTEM_COMPONENTS.length, 117);

  const ids = new Set(SYSTEM_COMPONENTS.map((c) => c.id));
  assert.equal(ids.size, 117);

  assert.equal(filterSystemComponents('content').length, 15);
  assert.equal(filterSystemComponents('cards').length, 15);
  assert.equal(filterSystemComponents('ui').length, 15);
  assert.equal(filterSystemComponents('blogarchives').length, 10);
  assert.equal(filterSystemComponents('blogposts').length, 10);
  assert.equal(filterSystemComponents('navbars').length, 5);
});

test('all six Echo devices appear across every layer of the design system', () => {
  const allEchoes = SYSTEM_COMPONENTS.map((c) => c.echoUsed).join(' ');
  for (const name of [
    'Breath of Clearance',
    'Microfibre Sweep',
    'Microfibre Fold',
    'Eucalyptus Droplet',
    'Canopy Arch',
    'Whistle Curve',
  ]) {
    assert.ok(allEchoes.includes(name), `Missing Echo ${name} in design system`);
  }
});

test('editorial data and brand constants stay consistent with Whistle Clean Australia', () => {
  assert.equal(BRAND.accent, '#166F64');
  assert.equal(BRAND.founded, 2014);
  assert.equal(SERVICES.length, 6);
  assert.equal(STATS.length, 4);
  assert.equal(ARCHIVE_ENTRIES.length, 10);
  assert.equal(LONGFORM_PARAGRAPHS.morningCraft.length, 5);
  assert.equal(LONGFORM_PARAGRAPHS.medicalProtocol.length, 5);
  assert.equal(LONGFORM_PARAGRAPHS.clientCare.length, 5);
});
