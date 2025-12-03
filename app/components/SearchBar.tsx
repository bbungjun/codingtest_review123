'use client';

import { ProblemCategory } from '../lib/types';

const categories: (ProblemCategory | 'all')[] = [
  'all',
  'DP',
  'Greedy',
  'Graph',
  'DFS/BFS',
  'Binary Search',
  'Two Pointer',
  'Simulation',
  'Implementation',
  'String',
  'Math',
  'Data Structure',
  'Sorting',
  'Backtracking',
  'Shortest Path',
  'etc',
];

interface SearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: ProblemCategory | 'all';
  onCategoryChange: (category: ProblemCategory | 'all') => void;
}

export default function SearchBar({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
}: SearchBarProps) {
  return (
    <div className="space-y-4 mb-6">
      <div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="문제 제목이나 메모로 검색..."
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`px-3 py-1 rounded-full text-sm font-medium transition ${
              selectedCategory === category
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {category === 'all' ? '전체' : category}
          </button>
        ))}
      </div>
    </div>
  );
}
