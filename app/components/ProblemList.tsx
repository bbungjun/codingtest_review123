'use client';

import { useState } from 'react';
import { Problem, ProblemCategory } from '../lib/types';

const categories: ProblemCategory[] = [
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

interface ProblemListProps {
  problems: Problem[];
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: { memo?: string; category?: ProblemCategory; solve_count?: number }) => void;
}

export default function ProblemList({ problems, onDelete, onUpdate }: ProblemListProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editMemo, setEditMemo] = useState('');
  const [editCategory, setEditCategory] = useState<ProblemCategory>('Implementation');
  const [editSolveCount, setEditSolveCount] = useState(1);

  const handleEdit = (problem: Problem) => {
    setEditingId(problem.id);
    setEditMemo(problem.memo || '');
    setEditCategory(problem.category);
    setEditSolveCount(problem.solve_count || 1);
  };

  const handleSave = (id: string) => {
    onUpdate(id, { memo: editMemo, category: editCategory, solve_count: editSolveCount });
    setEditingId(null);
  };

  const handleCancel = () => {
    setEditingId(null);
  };

  const handleIncrementSolveCount = (problem: Problem) => {
    onUpdate(problem.id, { solve_count: (problem.solve_count || 1) + 1 });
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getPlatformBadge = (platform: string) => {
    const colors = {
      programmers: 'bg-green-100 text-green-800',
      baekjoon: 'bg-blue-100 text-blue-800',
    };
    return colors[platform as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getSolveCountColor = (count: number) => {
    if (count === 1) {
      return 'border-l-4 border-yellow-400 bg-yellow-50';
    } else if (count === 2) {
      return 'border-l-4 border-orange-400 bg-orange-50';
    } else {
      return 'border-l-4 border-green-400 bg-green-50';
    }
  };

  if (problems.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        아직 등록된 문제가 없습니다. 첫 문제를 추가해보세요!
      </div>
    );
  }

  return (
    <div className="space-y-4 mt-6">
      {problems.map((problem) => (
        <div
          key={problem.id}
          className={`border border-gray-200 rounded-lg p-4 hover:shadow-md transition ${getSolveCountColor(
            problem.solve_count || 1
          )}`}
        >
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span
                  className={`px-2 py-1 rounded text-xs font-medium ${getPlatformBadge(
                    problem.platform
                  )}`}
                >
                  {problem.platform === 'programmers' ? '프로그래머스' : '백준'}
                </span>
                {editingId === problem.id ? (
                  <select
                    value={editCategory}
                    onChange={(e) => setEditCategory(e.target.value as ProblemCategory)}
                    className="px-2 py-1 border border-gray-300 rounded text-xs"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                ) : (
                  <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs font-medium">
                    {problem.category}
                  </span>
                )}
                {editingId === problem.id ? (
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-gray-600">풀이 횟수:</span>
                    <input
                      type="number"
                      min="1"
                      value={editSolveCount}
                      onChange={(e) => setEditSolveCount(parseInt(e.target.value) || 1)}
                      className="w-16 px-2 py-1 border border-gray-300 rounded text-xs"
                    />
                  </div>
                ) : (
                  <button
                    onClick={() => handleIncrementSolveCount(problem)}
                    className="px-2 py-1 bg-indigo-100 text-indigo-800 rounded text-xs font-medium hover:bg-indigo-200 transition"
                    title="풀이 횟수 증가"
                  >
                    풀이 {problem.solve_count || 1}회 ✓
                  </button>
                )}
              </div>
              <a
                href={problem.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-semibold text-blue-600 hover:text-blue-800 hover:underline"
              >
                {problem.title}
              </a>
              <p className="text-sm text-gray-500 mt-1">
                풀이 날짜: {formatDate(problem.solved_at)}
              </p>
            </div>
            <div className="flex gap-2">
              {editingId === problem.id ? (
                <>
                  <button
                    onClick={() => handleSave(problem.id)}
                    className="text-green-600 hover:text-green-800 text-sm font-medium"
                  >
                    저장
                  </button>
                  <button
                    onClick={handleCancel}
                    className="text-gray-600 hover:text-gray-800 text-sm font-medium"
                  >
                    취소
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => handleEdit(problem)}
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    수정
                  </button>
                  <button
                    onClick={() => {
                      if (confirm('정말 삭제하시겠습니까?')) {
                        onDelete(problem.id);
                      }
                    }}
                    className="text-red-600 hover:text-red-800 text-sm font-medium"
                  >
                    삭제
                  </button>
                </>
              )}
            </div>
          </div>
          {editingId === problem.id ? (
            <textarea
              value={editMemo}
              onChange={(e) => setEditMemo(e.target.value)}
              className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
              placeholder="메모를 입력하세요..."
            />
          ) : (
            problem.memo && (
              <div className="mt-2 p-3 bg-white bg-opacity-60 rounded text-sm text-gray-700">
                <strong className="text-gray-900">메모:</strong> {problem.memo}
              </div>
            )
          )}
        </div>
      ))}
    </div>
  );
}
