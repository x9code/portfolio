import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { emailLink, httpsUrl, lines, parseResume } from '../src/data/resume-model.ts';

const seed = JSON.parse(await readFile(new URL('../src/data/resume.json', import.meta.url), 'utf8'));

test('the published résumé round-trips through the same format used by the editor', () => {
  assert.deepEqual(parseResume(JSON.parse(JSON.stringify(seed))), seed);
});

test('the importer rejects a JSON file that is not a résumé', () => {
  for (const file of [null, [], {}, { ...seed, experience: 'not an array' }]) {
    assert.throws(() => parseResume(file), /résumé/);
  }
});

test('only safe HTTPS links and simple contact email addresses are rendered', () => {
  assert.equal(httpsUrl('https://github.com/x9code'), 'https://github.com/x9code');
  for (const link of ['javascript:alert(1)', 'data:text/html,hi', 'https://test:secret@github.com', 'http://example.com']) {
    assert.equal(httpsUrl(link), undefined);
  }
  assert.equal(emailLink('qa@example.com'), 'mailto:qa@example.com');
  assert.equal(emailLink('qa@example.com?bcc=someone@example.com'), undefined);
});

test('line-oriented skills and bullet points ignore blank lines', () => {
  assert.deepEqual(lines(' C#\r\n\r\n NUnit \n'), ['C#', 'NUnit']);
});
