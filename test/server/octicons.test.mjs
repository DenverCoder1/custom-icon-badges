import assert from 'node:assert/strict';
import test from 'node:test';
import OcticonsService from '../../server/dist/services/icons/OcticonsService.js';

test('renders a case-insensitive Octicon slug with a badge color alias', async () => {
  const icon = await OcticonsService.getIcon('Issue-Opened', 'success');

  assert.ok(icon);
  assert.equal(icon.slug, 'issue-opened');
  assert.equal(icon.type, 'svg+xml');
  const svg = Buffer.from(icon.data, 'base64').toString('utf8');
  assert.match(svg, /^<svg [^>]*xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
  assert.match(svg, /fill="#4c1"/);
  assert.match(svg, /octicon-issue-opened/);
});

test('returns null for an unknown Octicon', async () => {
  assert.equal(await OcticonsService.getIcon('not-an-octicon'), null);
});
