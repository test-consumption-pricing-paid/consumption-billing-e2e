export function monthlyReviewCount(pullRequestsInNinetyDays: number): number {
  return (pullRequestsInNinetyDays / 3) * 2
}
