'use client';

import { useEffect, useState } from 'react';
import { supabase } from './lib/supabase';
import { Problem, ProblemCategory } from './lib/types';
import ProblemForm from './components/ProblemForm';
import ProblemList from './components/ProblemList';
import Dashboard from './components/Dashboard';
import SearchBar from './components/SearchBar';

export default function Home() {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [filteredProblems, setFilteredProblems] = useState<Problem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<ProblemCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProblems();
  }, []);

  useEffect(() => {
    filterProblems();
  }, [problems, selectedCategory, searchQuery]);

  const fetchProblems = async () => {
    try {
      const { data, error } = await supabase
        .from('problems')
        .select('*')
        .order('solved_at', { ascending: false });

      if (error) throw error;
      setProblems(data || []);
    } catch (error) {
      console.error('문제 목록을 불러오는데 실패했습니다:', error);
      alert('문제 목록을 불러오는데 실패했습니다. Supabase 설정을 확인해주세요.');
    } finally {
      setLoading(false);
    }
  };

  const filterProblems = () => {
    let filtered = problems;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    if (searchQuery) {
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.memo?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredProblems(filtered);
  };

  const handleProblemAdded = () => {
    fetchProblems();
  };

  const handleProblemDeleted = async (id: string) => {
    try {
      const { error } = await supabase.from('problems').delete().eq('id', id);

      if (error) throw error;
      fetchProblems();
    } catch (error) {
      console.error('문제 삭제 실패:', error);
      alert('문제 삭제에 실패했습니다.');
    }
  };

  const handleProblemUpdated = async (
    id: string,
    updates: { memo?: string; category?: ProblemCategory; solve_count?: number }
  ) => {
    try {
      const { error } = await supabase
        .from('problems')
        .update(updates)
        .eq('id', id);

      if (error) throw error;
      fetchProblems();
    } catch (error) {
      console.error('문제 수정 실패:', error);
      alert('문제 수정에 실패했습니다.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">로딩 중...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            코딩 테스트 트래커
          </h1>
          <p className="text-gray-600">프로그래머스 & 백준 문제 풀이 기록</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-6">
            <ProblemForm onProblemAdded={handleProblemAdded} />
            <Dashboard problems={problems} />
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              <SearchBar
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
              />
              <ProblemList
                problems={filteredProblems}
                onDelete={handleProblemDeleted}
                onUpdate={handleProblemUpdated}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
