'use client';

import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Platform, ProblemCategory } from '../lib/types';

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

interface ProblemFormProps {
  onProblemAdded: () => void;
}

export default function ProblemForm({ onProblemAdded }: ProblemFormProps) {
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [platform, setPlatform] = useState<Platform>('programmers');
  const [category, setCategory] = useState<ProblemCategory>('Implementation');
  const [memo, setMemo] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const { error } = await supabase.from('problems').insert([
        {
          title,
          url,
          platform,
          category,
          memo: memo || null,
          solved_at: new Date().toISOString(),
        },
      ]);

      if (error) throw error;

      alert('문제가 추가되었습니다!');
      setTitle('');
      setUrl('');
      setMemo('');
      onProblemAdded();
    } catch (error) {
      console.error('문제 추가 실패:', error);
      alert('문제 추가에 실패했습니다. Supabase 설정을 확인해주세요.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">문제 추가</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            문제 제목
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="ex) 두 개 뽑아서 더하기"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            문제 링크
          </label>
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="https://..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            플랫폼
          </label>
          <select
            value={platform}
            onChange={(e) => setPlatform(e.target.value as Platform)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="programmers">프로그래머스</option>
            <option value="baekjoon">백준</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            유형
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as ProblemCategory)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            메모 (선택)
          </label>
          <textarea
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={3}
            placeholder="풀이 방법, 배운 점 등..."
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {submitting ? '추가 중...' : '문제 추가'}
        </button>
      </form>
    </div>
  );
}
