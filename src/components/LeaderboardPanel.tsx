import React, { useState } from 'react';
import { useApp } from './AppContext';
import { Award, Trophy, Crown, Sparkles, School, Medal, Search } from 'lucide-react';

export const LeaderboardPanel: React.FC = () => {
  const { students, classes } = useApp();
  const [selectedClassId, setSelectedClassId] = useState('all');

  // Filter students
  const filteredStudents = students.filter((s) => {
    return selectedClassId === 'all' || s.classId === selectedClassId;
  });

  // Sort students by coins in descending order
  const sortedStudents = [...filteredStudents].sort((a, b) => b.coins - a.coins);

  // Helper for rank decoration
  const getRankBadge = (index: number) => {
    switch (index) {
      case 0:
        return (
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-yellow-300 to-amber-500 text-white shadow-md">
            <Crown className="h-4 w-4 animate-bounce" />
          </div>
        );
      case 1:
        return (
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-slate-200 to-slate-400 text-slate-800 shadow-md">
            <Medal className="h-4 w-4" />
          </div>
        );
      case 2:
        return (
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-amber-600 to-amber-800 text-amber-100 shadow-md">
            <Medal className="h-4 w-4" />
          </div>
        );
      default:
        return (
          <div className="text-sm font-bold text-slate-400 w-7 text-center">
            {index + 1}
          </div>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-on-background font-sans">
            ตารางอันดับนักศึกษายอดเยี่ยม (Leaderboard)
          </h2>
          <p className="text-sm text-on-surface-variant font-medium mt-1">
            เชิดชูเกียรติและติดตามประเมินระดับการมีส่วนร่วมของนักศึกษาในห้องเรียนวิชา
          </p>
        </div>

        {/* Class selector filter */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-on-surface-variant hidden sm:inline">จัดอันดับโดย:</span>
          <select
            value={selectedClassId}
            onChange={(e) => setSelectedClassId(e.target.value)}
            className="bg-surface-container border-none rounded-lg py-2 px-3 text-xs text-on-surface font-bold focus:outline-none cursor-pointer"
          >
            <option value="all">แสดงผลทุกคลาสเรียน</option>
            {classes.map((cls) => (
              <option key={cls.id} value={cls.id}>
                [{cls.code}] {cls.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Top 3 Spotlight Banner */}
      {sortedStudents.length >= 3 && selectedClassId === 'all' && (
        <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto pt-4 pb-6">
          {/* Rank 2 (Left) */}
          <div className="flex flex-col items-center justify-end p-4 rounded-2xl bg-surface-container-lowest border border-outline-variant/20 shadow-sm text-center relative h-48 mt-8">
            <div className="absolute top-0 -translate-y-1/2 flex flex-col items-center">
              <div className="h-14 w-14 rounded-full bg-slate-100 border-2 border-slate-300 flex items-center justify-center text-slate-700 font-extrabold text-sm shadow-md">
                {sortedStudents[1].avatarText}
              </div>
              <div className="bg-slate-400 text-white rounded-full text-[9px] font-bold px-2 py-0.5 -mt-2">
                อันดับ 2
              </div>
            </div>
            <h4 className="font-bold text-xs text-on-background mt-4 truncate max-w-full">
              {sortedStudents[1].name}
            </h4>
            <span className="text-[10px] text-amber-700 font-extrabold mt-1">
              {sortedStudents[1].coins} Coins
            </span>
          </div>

          {/* Rank 1 (Center) */}
          <div className="flex flex-col items-center justify-end p-5 rounded-2xl bg-gradient-to-b from-yellow-500/10 to-surface-container-lowest border-2 border-yellow-400 shadow-md text-center relative h-56">
            <div className="absolute top-0 -translate-y-1/2 flex flex-col items-center">
              <div className="h-16 w-16 rounded-full bg-yellow-50 border-4 border-yellow-400 flex items-center justify-center text-yellow-800 font-extrabold text-sm shadow-lg relative">
                <Crown className="absolute -top-5 left-1/2 -translate-x-1/2 h-5 w-5 text-yellow-500 animate-pulse" />
                {sortedStudents[0].avatarText}
              </div>
              <div className="bg-yellow-500 text-white rounded-full text-[10px] font-bold px-3 py-0.5 -mt-2 shadow-sm">
                อันดับ 1
              </div>
            </div>
            <h4 className="font-bold text-sm text-on-background mt-4 truncate max-w-full">
              {sortedStudents[0].name}
            </h4>
            <span className="text-xs text-amber-700 font-black flex items-center gap-0.5 mt-1">
              <Sparkles className="h-4 w-4 text-gold" />
              {sortedStudents[0].coins} Coins
            </span>
          </div>

          {/* Rank 3 (Right) */}
          <div className="flex flex-col items-center justify-end p-4 rounded-2xl bg-surface-container-lowest border border-outline-variant/20 shadow-sm text-center relative h-48 mt-8">
            <div className="absolute top-0 -translate-y-1/2 flex flex-col items-center">
              <div className="h-14 w-14 rounded-full bg-amber-50 border-2 border-amber-700 flex items-center justify-center text-amber-800 font-extrabold text-sm shadow-md">
                {sortedStudents[2].avatarText}
              </div>
              <div className="bg-amber-700 text-white rounded-full text-[9px] font-bold px-2 py-0.5 -mt-2">
                อันดับ 3
              </div>
            </div>
            <h4 className="font-bold text-xs text-on-background mt-4 truncate max-w-full">
              {sortedStudents[2].name}
            </h4>
            <span className="text-[10px] text-amber-700 font-extrabold mt-1">
              {sortedStudents[2].coins} Coins
            </span>
          </div>
        </div>
      )}

      {/* Ranks Table list */}
      <div className="rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-5 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant/30 text-xs text-on-surface-variant font-bold">
                <th className="py-3 px-3 w-16 text-center">อันดับ</th>
                <th className="py-3 px-3">นักศึกษา</th>
                <th className="py-3 px-3">สังกัดคลาส</th>
                <th className="py-3 px-3 text-center">เลเวล</th>
                <th className="py-3 px-3 text-right">คะแนนรวม</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sortedStudents.map((std, idx) => {
                const cls = classes.find((c) => c.id === std.classId);
                return (
                  <tr key={std.id} className="hover:bg-surface-container-low/40 transition-colors text-sm">
                    <td className="py-4 px-3 flex items-center justify-center">
                      {getRankBadge(idx)}
                    </td>
                    <td className="py-4 px-3 font-semibold text-on-background">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold border border-slate-200">
                          {std.avatarText}
                        </div>
                        <div>
                          <span>{std.name}</span>
                          <span className="text-[10px] text-on-surface-variant font-medium block mt-0.5">{std.studentId}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-3 text-xs text-on-surface-variant font-medium">
                      {cls ? `[${cls.code}] ${cls.name}` : '-'}
                    </td>
                    <td className="py-4 px-3 text-center font-bold text-xs text-amber-600">
                      Level {std.level}
                    </td>
                    <td className="py-4 px-3 text-right font-extrabold text-amber-700">
                      {std.coins} Coins
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
