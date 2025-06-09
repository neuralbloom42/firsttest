export interface LeaderboardEntry {
  user: string;
  steps: number;
}

export function getTopUsers(): LeaderboardEntry[] {
  return [
    { user: 'alice', steps: 12000 },
    { user: 'bob', steps: 11000 }
  ];
}
