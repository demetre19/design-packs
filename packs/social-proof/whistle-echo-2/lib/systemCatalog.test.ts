import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  COMPONENT_ECHO_MAP,
  FOUNDATION_SPEC,
  SYSTEM_GROUPS,
  getTotalComponentCount,
} from './systemCatalog';
import { ECHO_CANDIDATES, type EchoId } from './echoes';

test('system catalog accounts for all 115 components across 21 folders', () => {
  assert.equal(SYSTEM_GROUPS.length, 21);
  assert.equal(getTotalComponentCount(), 115);

  for (const group of SYSTEM_GROUPS) {
    assert.equal(group.componentNames.length, group.count);
    for (const name of group.componentNames) {
      const filePath = path.join(process.cwd(), 'components', group.folder, `${name}.tsx`);
      assert.ok(fs.existsSync(filePath), `Missing component file: ${filePath}`);
      const content = fs.readFileSync(filePath, 'utf8');
      const firstLine = content.split('\n')[0];
      assert.ok(firstLine.startsWith('/*'), `${name}.tsx missing leading spec comment`);
      assert.ok(COMPONENT_ECHO_MAP[name], `${name} missing from COMPONENT_ECHO_MAP`);
    }
  }
});

test('all six echoes are actively distributed across all 115 components', () => {
  assert.equal(Object.keys(COMPONENT_ECHO_MAP).length, 115);
  const counts: Record<EchoId, number> = {
    'squeegee-pass': 0,
    'eucalyptus-plume': 0,
    'microfibre-fold': 0,
    'ninety-day-calibration': 0,
    'sunlit-threshold': 0,
    'breath-mark': 0,
  };

  for (const echoId of Object.values(COMPONENT_ECHO_MAP)) {
    counts[echoId] += 1;
  }

  for (const candidate of ECHO_CANDIDATES) {
    assert.ok(
      counts[candidate.id] >= 14,
      `Echo ${candidate.id} has too few components (${counts[candidate.id]})`
    );
  }
});

test('foundation specification honors #166F64, Clarity direction, and single font family', () => {
  const accent = FOUNDATION_SPEC.palette.find((p) => p.role === 'Accent');
  assert.equal(accent?.hex, '#166F64');
  assert.equal(FOUNDATION_SPEC.oneWord, 'Clarity');
  assert.equal(FOUNDATION_SPEC.typography.family, 'Plus Jakarta Sans');
});
