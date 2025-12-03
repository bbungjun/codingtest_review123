'use client';

import { Problem } from '../lib/types';

interface DashboardProps {
  problems: Problem[];
}

export default function Dashboard({ problems }: DashboardProps) {
  const getStats = () => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());
    startOfWeek.setHours(0, 0, 0, 0);

    const byCategory: Record<string, number> = {};
    let todayCount = 0;
    let thisWeekCount = 0;

    problems.forEach((problem) => {
      const solvedDate = new Date(problem.solved_at);

      // 유형별 집계
      byCategory[problem.category] = (byCategory[problem.category] || 0) + 1;

      // 오늘 집계
      const solvedDateOnly = new Date(
        solvedDate.getFullYear(),
        solvedDate.getMonth(),
        solvedDate.getDate()
      );
      if (solvedDateOnly.getTime() === today.getTime()) {
        todayCount++;
      }

      // 이번 주 집계
      if (solvedDate >= startOfWeek) {
        thisWeekCount++;
      }
    });

    return {
      total: problems.length,
      byCategory,
      today: todayCount,
      thisWeek: thisWeekCount,
    };
  };

  const stats = getStats();

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">통계</h2>

      <div className="space-y-4">
        {/* 총 문제 수 */}
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-4 rounded-lg">
          <div className="text-sm opacity-90">총 문제 수</div>
          <div className="text-3xl font-bold">{stats.total}</div>
        </div>

        {/* 일간/주간 통계 */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-4 rounded-lg">
            <div className="text-sm opacity-90">오늘</div>
            <div className="text-3xl font-bold">{stats.today}</div>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-4 rounded-lg">
            <div className="text-sm opacity-90">이번 주</div>
            <div className="text-3xl font-bold">{stats.thisWeek}</div>
          </div>
        </div>

        {/* 유형별 통계 */}
        <div className="border-t pt-4">
          <h3 className="font-semibold text-gray-700 mb-3">유형별</h3>
          <div className="space-y-2">
            {Object.entries(stats.byCategory)
              .sort(([, a], [, b]) => b - a)
              .map(([category, count]) => (
                <div key={category} className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">{category}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-16 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-purple-600 h-2 rounded-full"
                        style={{
                          width: `${(count / stats.total) * 100}%`,
                        }}
                      />
                    </div>
                    <span className="font-semibold text-purple-600 min-w-[2rem] text-right">
                      {count}
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
