export type Platform = 'programmers' | 'baekjoon';

export type ProblemCategory =
  | 'DP'
  | 'Greedy'
  | 'Graph'
  | 'DFS/BFS'
  | 'Binary Search'
  | 'Two Pointer'
  | 'Simulation'
  | 'Implementation'
  | 'String'
  | 'Math'
  | 'Data Structure'
  | 'Sorting'
  | 'Backtracking'
  | 'Shortest Path'
  | 'etc';

export interface Problem {
  id: string;
  title: string;
  url: string;
  platform: Platform;
  category: ProblemCategory;
  solved_at: string; // ISO date string
  solve_count: number; // 풀이 횟수
  memo?: string;
  created_at: string;
  updated_at: string;
}

export interface NewProblem {
  title: string;
  url: string;
  platform: Platform;
  category: ProblemCategory;
  memo?: string;
}

export interface ProblemStats {
  total: number;
  byCategory: Record<ProblemCategory, number>;
  byPlatform: Record<Platform, number>;
  thisMonth: number;
  thisWeek: number;
}
