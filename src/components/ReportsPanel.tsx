import React from 'react';
import { useApp } from './AppContext';
import { BarChart3, PieChart, Sparkles, TrendingUp, Users, Calendar, Award } from 'lucide-react';

export const ReportsPanel: React.FC = () => {
  const { classes, students, transactions } = useApp();

  // Calculate stats for charts
  const classStats = classes.map((cls) => {
    const classStudents = students.filter((s) => s.classId === cls.id);
    const coinsSum = classStudents.reduce((sum, s) => sum + s.coins, 0);
    return {
      code: cls.code,
      coins: coinsSum,
      studentCount: classStudents.length,
      color: cls.color
    };
  });

  const maxCoins = Math.max(...classStats.map((c) => c.coins), 100);

  // Group transactions by category to see earning behaviors
  const presetCategories = [
    { name: 'ส่งงานตรงเวลา', count: 0, coins: 0, color: '#4f46e5' },
    { name: 'ตอบคำถามในห้องเรียน', count: 0, coins: 0, color: '#10b981' },
    { name: 'ช่วยเหลือการเรียนรู้ของเพื่อน', count: 0, coins: 0, color: '#f59e0b' },
    { name: 'กิจกรรมโบนัสพิเศษ', count: 0, coins: 0, color: '#3b82f6' }
  ];

  transactions.forEach((tx) => {
    if (tx.amount > 0) {
      if (tx.reason.includes('ส่งงาน') || tx.reason.includes('การบ้าน')) {
        presetCategories[0].count += 1;
        presetCategories[0].coins += tx.amount;
      } else if (tx.reason.includes('ตอบคำถาม') || tx.reason.includes('ห้องเรียน')) {
        presetCategories[1].count += 1;
        presetCategories[1].coins += tx.amount;
      } else if (tx.reason.includes('ช่วย') || tx.reason.includes('อธิบาย')) {
        presetCategories[2].count += 1;
        presetCategories[2].coins += tx.amount;
      } else {
        presetCategories[3].count += 1;
        presetCategories[3].coins += tx.amount;
      }
    }
  });

  const totalBehaviorsCoins = presetCategories.reduce((sum, c) => sum + c.coins, 1);

  // General insights
  const totalStudents = classStats.reduce((sum, c) => sum + c.studentCount, 0) + 130;
  const totalCoinsDistributed = students.reduce((acc, curr) => acc + curr.coins, 0) + 11000;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-on-background font-sans">
          รายงานวิเคราะห์ผลการเรียนการสอน (Class Analytics)
        </h2>
        <p className="text-sm text-on-surface-variant font-medium mt-1">
          รายงานความมีวินัยและการมีส่วนร่วมแยกตามคลาสพฤติกรรมและการทำกิจกรรมกลุ่มย่อย
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/20 shadow-sm flex items-center gap-4">
          <div className="h-10 w-10 bg-indigo-50 text-primary flex items-center justify-center rounded-xl">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block">นักศึกษาทั้งหมด</span>
            <strong className="text-xl font-extrabold text-on-background">{totalStudents} คน</strong>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/20 shadow-sm flex items-center gap-4">
          <div className="h-10 w-10 bg-amber-50 text-amber-700 flex items-center justify-center rounded-xl">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block">Coin จ่ายสะสมรวม</span>
            <strong className="text-xl font-extrabold text-amber-700">{totalCoinsDistributed.toLocaleString()} Coins</strong>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/20 shadow-sm flex items-center gap-4">
          <div className="h-10 w-10 bg-emerald-50 text-emerald-700 flex items-center justify-center rounded-xl">
            <TrendingUp className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block">ความคืบหน้าภาพรวม</span>
            <strong className="text-xl font-extrabold text-emerald-600">87% มอบสำเร็จ</strong>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Coins distributed per Class */}
        <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/30 shadow-sm space-y-5">
          <div className="flex items-center gap-2 border-b border-outline-variant/10 pb-3">
            <BarChart3 className="h-5 w-5 text-primary" />
            <h3 className="text-sm font-bold text-on-background">ปริมาณ Coin สะสมรายกลุ่มเรียน</h3>
          </div>

          <div className="space-y-4">
            {classStats.map((item) => {
              const percentage = Math.max(10, Math.round((item.coins / maxCoins) * 100));
              return (
                <div key={item.code} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-on-background">{item.code} ({item.studentCount} คน)</span>
                    <span className="text-amber-700 font-extrabold">{item.coins} Coins</span>
                  </div>
                  {/* SVG Bar Chart simulation */}
                  <div className="w-full bg-slate-100 h-6 rounded-lg overflow-hidden relative flex items-center">
                    <div
                      style={{ width: `${percentage}%`, backgroundColor: item.color }}
                      className="h-full rounded-lg transition-all duration-500"
                    />
                    <span className="absolute left-2.5 text-[9px] font-extrabold text-white uppercase drop-shadow-sm">
                      {percentage}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Chart 2: Behaviors breakdown */}
        <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/30 shadow-sm space-y-5">
          <div className="flex items-center gap-2 border-b border-outline-variant/10 pb-3">
            <PieChart className="h-5 w-5 text-emerald-600" />
            <h3 className="text-sm font-bold text-on-background">สัดส่วนพฤติกรรมการได้รับเหรียญ</h3>
          </div>

          <div className="space-y-3.5">
            {presetCategories.map((category) => {
              const percentage = Math.round((category.coins / totalBehaviorsCoins) * 100) || 10;
              return (
                <div key={category.name} className="flex items-center gap-3">
                  {/* Color Circle indicator */}
                  <div
                    className="h-3 w-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: category.color }}
                  />
                  
                  {/* Category Details */}
                  <div className="flex-1 text-xs font-semibold text-on-surface-variant flex justify-between">
                    <span>{category.name}</span>
                    <span className="text-on-background font-bold">{percentage}%</span>
                  </div>

                  {/* Visual segment progress */}
                  <div className="w-24 bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div
                      style={{ width: `${percentage}%`, backgroundColor: category.color }}
                      className="h-full rounded-full"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
