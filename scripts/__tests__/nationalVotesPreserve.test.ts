import assert from 'node:assert/strict';
import test from 'node:test';
import { shouldPreservePriorVoteRow } from '../lib/nationalVotesPreserve';

test('full vote refresh preserves prior rows when chamber fetch failed and fresh data is shallower', () => {
  assert.equal(
    shouldPreservePriorVoteRow({
      forceReplace: true,
      chamberFetchFailed: true,
      priorCount: 30,
      freshCount: 0,
    }),
    true,
  );
});

test('full-depth vote refresh preserves prior rows when a partial outage loses depth', () => {
  assert.equal(
    shouldPreservePriorVoteRow({
      forceReplace: true,
      chamberFetchFailed: true,
      priorCount: 201,
      freshCount: 12,
    }),
    true,
  );
});

test('full vote refresh may replace rows when no chamber fetch failed', () => {
  assert.equal(
    shouldPreservePriorVoteRow({
      forceReplace: true,
      chamberFetchFailed: false,
      priorCount: 30,
      freshCount: 0,
    }),
    false,
  );
});

test('incremental vote refresh uses merge path rather than full-row preservation', () => {
  assert.equal(
    shouldPreservePriorVoteRow({
      forceReplace: false,
      chamberFetchFailed: true,
      priorCount: 30,
      freshCount: 0,
    }),
    false,
  );
});

test('fetch failure with equal or deeper fresh data does not block replacement', () => {
  assert.equal(
    shouldPreservePriorVoteRow({
      forceReplace: true,
      chamberFetchFailed: true,
      priorCount: 30,
      freshCount: 30,
    }),
    false,
  );
});
