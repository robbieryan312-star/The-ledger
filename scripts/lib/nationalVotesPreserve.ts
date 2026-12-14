interface PreservePriorVoteRowArgs {
  forceReplace: boolean;
  chamberFetchFailed: boolean;
  priorCount: number;
  freshCount: number;
}

/**
 * Full-depth/full-refresh runs are allowed to replace a row only when the fetch
 * path for that chamber was healthy. A partial outage is not evidence that
 * committed votes disappeared.
 */
export function shouldPreservePriorVoteRow({
  forceReplace,
  chamberFetchFailed,
  priorCount,
  freshCount,
}: PreservePriorVoteRowArgs): boolean {
  return forceReplace && chamberFetchFailed && priorCount > freshCount;
}
