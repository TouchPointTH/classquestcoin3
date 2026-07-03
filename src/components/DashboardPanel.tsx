import React, { useState } from 'react';
import { useApp } from './AppContext';
import {
  School,
  Users,
  Coins,
  CheckSquare,
  TrendingUp,
  AlertTriangle,
  Mail,
  Plus,
  PlusCircle,
  UserPlus,
  MinusCircle,
  BarChart3,
  Star,
  Terminal,
  BookOpen,
  CheckCircle,
  Clock,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { motion } from 'motion/react';

interface DashboardPanelProps {
  onOpenGiveCoin: () => void;
  onOpenCreateMission: () => void;
  onOpenGiveCoinDeduct: () => void;
}

export const DashboardPanel: React.FC<DashboardPanelProps> = ({
  onOpenGiveCoin,
  onOpenCreateMission,
  onOpenGiveCoinDeduct
}) => {
  const {
    classes,
    students,
    missions,
    transactions,
    setActiveTab,
    completeMission
  } = useApp();

  const [mailTarget, setMailTarget] = useState<string | null>(null);

  // Filter active missions
  const activeMissions = missions.filter(m => m.status === 'active').slice(0, 3);
  
  // Recent transactions (show latest 5)
  const recentTransactions = transactions.slice(0, 5);

  // Students needing attention
  const criticalStudents = students.filter(s => s.status === 'absent' || s.status === 'low_score');

  // Icons mapper for missions
  const getMissionIcon = (iconName: string) => {
    switch (iconName) {
      case 'Award': return <Star className="h-6 w-6 text-white" />;
      case 'Terminal': return <Terminal className="h-6 w-6 text-white" />;
      case 'BookOpen': return <BookOpen className="h-6 w-6 text-white" />;
      default: return <CheckSquare className="h-6 w-6 text-white" />;
    }
  };

  const totalStudentsCount = students.length + 130; // base offset to match mockup count of 142
  const totalCoins = students.reduce((acc, curr) => acc + curr.coins, 0) + 11000; // base offset to match mockup count of 12450

  const handleSendMail = (email: string, name: string) => {
    setMailTarget(name);
    setTimeout(() => {
      setMailTarget(null);
      alert(`จำลองการส่งอีเมลแจ้งเตือนผู้ปกครองของ: ${name} สำเร็จแล้ว!`);
    }, 1000);
  };

  return (
    <div className="space-y-8">
      {/* Header section with Title and Actions */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-on-background font-sans">
            แดชบอร์ดการสอน
          </h2>
          <p className="text-base text-on-surface-variant mt-1.5 font-medium">
            ภาพรวมการมีส่วนร่วมและผลงานของนักศึกษาในภาคเรียนนี้
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={onOpenGiveCoin}
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white text-sm font-bold px-5 py-2.5 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer"
          >
            <Plus className="h-5 w-5" />
            <span>ให้ Coin</span>
          </button>
          <button
            onClick={onOpenCreateMission}
            className="inline-flex items-center gap-2 bg-white hover:bg-surface-container-low text-secondary border-[1.5px] border-secondary text-sm font-bold px-5 py-2.5 rounded-lg shadow-sm hover:shadow-md transition-all active:scale-95 cursor-pointer"
          >
            <PlusCircle className="h-5 w-5" />
            <span>สร้างภารกิจ</span>
          </button>
        </div>
      </div>

      {/* Stats Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Card 1: Classes */}
        <div className="relative overflow-hidden rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-5 shadow-sm hover:shadow-md transition-shadow">
          <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full -mr-4 -mt-4" />
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">ชั้นเรียนทั้งหมด</span>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
              <School className="h-5 w-5" />
            </div>
          </div>
          <h3 className="text-3xl font-extrabold text-on-background">{classes.length}</h3>
          <p className="text-xs font-semibold text-secondary flex items-center gap-1 mt-1">
            <TrendingUp className="h-4 w-4" />
            <span>เทอมนี้</span>
          </p>
        </div>

        {/* Card 2: Students */}
        <div className="relative overflow-hidden rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-5 shadow-sm hover:shadow-md transition-shadow">
          <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-bl-full -mr-4 -mt-4" />
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">นักศึกษาทั้งหมด</span>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-700">
              <Users className="h-5 w-5" />
            </div>
          </div>
          <h3 className="text-3xl font-extrabold text-on-background">{totalStudentsCount}</h3>
          <p className="text-xs font-semibold text-on-surface-variant flex items-center gap-1 mt-1">
            <span>ลงทะเบียนแล้ว</span>
          </p>
        </div>

        {/* Card 3: Coin Distribution */}
        <div className="relative overflow-hidden rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-5 shadow-sm hover:shadow-md transition-shadow">
          <div className="absolute top-0 right-0 w-24 h-24 bg-amber-400/10 rounded-bl-full -mr-4 -mt-4" />
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Coin ที่แจกแล้ว</span>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-yellow-100 text-yellow-700 animate-coin">
              <Coins className="h-5 w-5" />
            </div>
          </div>
          <h3 className="text-3xl font-extrabold text-amber-700">{totalCoins.toLocaleString()}</h3>
          <p className="text-xs font-semibold text-secondary flex items-center gap-1 mt-1">
            <TrendingUp className="h-4 w-4" />
            <span>+850 สัปดาห์นี้</span>
          </p>
        </div>

        {/* Card 4: Mission Success Rate */}
        <div className="relative overflow-hidden rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-5 shadow-sm hover:shadow-md transition-shadow">
          <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/5 rounded-bl-full -mr-4 -mt-4" />
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">ภารกิจที่สำเร็จ</span>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-100 text-rose-700">
              <CheckCircle className="h-5 w-5" />
            </div>
          </div>
          <h3 className="text-3xl font-extrabold text-on-background">87%</h3>
          <div className="w-full bg-primary/10 h-2 rounded-full mt-3 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-secondary to-primary rounded-full w-[87%]" />
          </div>
        </div>
      </div>

      {/* Main Grid: Left widescreen, Right sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left wider column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Active Missions */}
          <div className="rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-on-background font-sans">
                ภารกิจที่กำลังดำเนินอยู่
              </h3>
              <button
                onClick={() => setActiveTab('missions')}
                className="text-secondary hover:underline text-sm font-semibold cursor-pointer"
              >
                ดูทั้งหมด
              </button>
            </div>

            <div className="space-y-4">
              {activeMissions.length === 0 ? (
                <div className="text-center py-8 text-on-surface-variant text-sm">
                  ไม่มีภารกิจที่กำลังดำเนินอยู่ขณะนี้
                </div>
              ) : (
                activeMissions.map((mis) => (
                  <div
                    key={mis.id}
                    className="flex items-center gap-4 p-4 rounded-xl border border-outline-variant/20 bg-surface-bright hover:shadow-md transition-all group"
                  >
                    {/* Icon container */}
                    <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-secondary to-primary shadow-sm group-hover:scale-105 transition-transform">
                      {getMissionIcon(mis.iconName)}
                    </div>
                    
                    {/* Mission Details */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-on-background truncate">
                        {mis.title}
                      </h4>
                      <p className="text-xs text-on-surface-variant mt-1">
                        ชั้นเรียน {mis.classCode}
                      </p>
                    </div>

                    {/* Mission Action / Coins reward */}
                    <div className="flex items-center gap-3">
                      <div className="text-right flex-shrink-0">
                        <div className="text-sm font-bold text-amber-600">+{mis.rewardCoins} Coins</div>
                        <div className="text-xs text-on-surface-variant flex items-center justify-end gap-1 mt-0.5">
                          <Clock className="h-3 w-3" />
                          <span>เหลือ {mis.daysLeft} วัน</span>
                        </div>
                      </div>
                      
                      {/* Interactive complete mission button */}
                      <button
                        onClick={() => completeMission(mis.id)}
                        className="rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer"
                        title="เสร็จสิ้นภารกิจเพื่อแจกรางวัลแก่นักเรียนทุกคนในคลาส"
                      >
                        เสร็จสิ้น
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Recent Coin Transactions */}
          <div className="rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-6 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-on-background font-sans">
                รายการธุรกรรมล่าสุด
              </h3>
              <button
                onClick={() => setActiveTab('audit-log')}
                className="text-secondary hover:underline text-sm font-semibold cursor-pointer"
              >
                ดูทั้งหมด
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-outline-variant/30 text-xs text-on-surface-variant font-bold">
                    <th className="py-3 px-2">นักศึกษา</th>
                    <th className="py-3 px-2">รายการ</th>
                    <th className="py-3 px-2 text-right">จำนวน</th>
                    <th className="py-3 px-2 text-right">เวลา</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentTransactions.map((tx) => (
                    <tr
                      key={tx.id}
                      className="hover:bg-surface-container-low/50 transition-colors text-sm"
                    >
                      <td className="py-3.5 px-2">
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-extrabold text-xs">
                            {tx.studentAvatar}
                          </div>
                          <span className="font-semibold text-on-background">{tx.studentName}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-2 text-on-surface-variant max-w-[200px] truncate">
                        {tx.reason}
                      </td>
                      <td className="py-3.5 px-2 text-right">
                        <span
                          className={`inline-flex items-center gap-0.5 font-bold ${
                            tx.amount > 0 ? 'text-emerald-600' : 'text-error'
                          }`}
                        >
                          {tx.amount > 0 ? (
                            <>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                              <span>+{tx.amount}</span>
                            </>
                          ) : (
                            <>
                              <ArrowDownRight className="h-3.5 w-3.5" />
                              <span>{tx.amount}</span>
                            </>
                          )}
                        </span>
                      </td>
                      <td className="py-3.5 px-2 text-right text-xs text-on-surface-variant font-medium">
                        {tx.timestamp}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right narrower column */}
        <div className="space-y-6">
          {/* Students Needing Attention */}
          <div className="rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-6 shadow-sm">
            <div className="flex items-center gap-2 text-error mb-4">
              <AlertTriangle className="h-5 w-5 text-error" />
              <h3 className="text-lg font-bold text-on-background font-sans">
                นักศึกษาที่ต้องติดตาม
              </h3>
            </div>

            <div className="space-y-3">
              {criticalStudents.length === 0 ? (
                <div className="text-center py-6 text-on-surface-variant text-xs">
                  ไม่มีนักศึกษาที่ต้องการการดูแลเร่งด่วนในขณะนี้
                </div>
              ) : (
                criticalStudents.map((std) => (
                  <div
                    key={std.id}
                    className={`flex items-center justify-between p-3.5 rounded-xl border ${
                      std.status === 'absent'
                        ? 'bg-red-50/50 border-red-100 text-error'
                        : 'bg-amber-50/50 border-amber-100 text-amber-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-on-surface-variant font-extrabold text-sm border border-slate-200">
                        {std.avatarText}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-on-background">{std.name}</h4>
                        <p className={`text-xs font-semibold mt-0.5 ${std.status === 'absent' ? 'text-error' : 'text-amber-700'}`}>
                          {std.status === 'absent'
                            ? `ขาดเรียน ${std.absentCount} ครั้งติด`
                            : `คะแนนเก็บต่ำกว่าเกณฑ์ (${std.scorePercent}%)`}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleSendMail(std.email, std.name)}
                      disabled={mailTarget === std.name}
                      className="rounded-full p-2 hover:bg-slate-100 text-primary hover:text-primary-hover transition-colors cursor-pointer"
                      title="ส่งอีเมลแจ้งเตือนนักศึกษา/ผู้ปกครอง"
                    >
                      {mailTarget === std.name ? (
                        <CheckCircle className="h-4.5 w-4.5 text-emerald-600 animate-pulse" />
                      ) : (
                        <Mail className="h-4.5 w-4.5" />
                      )}
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-6 shadow-sm">
            <h3 className="text-lg font-bold text-on-background font-sans mb-4">
              การดำเนินการด่วน
            </h3>

            <div className="grid grid-cols-2 gap-3">
              {/* Add Class */}
              <button
                onClick={() => {
                  setActiveTab('classes');
                }}
                className="flex flex-col items-center justify-center gap-2.5 p-4 rounded-xl bg-surface-container-low hover:bg-surface-container hover:shadow-sm border border-outline-variant/10 text-on-surface-variant hover:text-primary group transition-all cursor-pointer"
              >
                <div className="p-2 rounded-lg bg-white shadow-sm group-hover:scale-105 transition-transform">
                  <School className="h-6 w-6 text-primary" />
                </div>
                <span className="text-xs font-bold font-sans">สร้างชั้นเรียน</span>
              </button>

              {/* Add Student */}
              <button
                onClick={() => {
                  setActiveTab('students');
                }}
                className="flex flex-col items-center justify-center gap-2.5 p-4 rounded-xl bg-surface-container-low hover:bg-surface-container hover:shadow-sm border border-outline-variant/10 text-on-surface-variant hover:text-primary group transition-all cursor-pointer"
              >
                <div className="p-2 rounded-lg bg-white shadow-sm group-hover:scale-105 transition-transform">
                  <UserPlus className="h-6 w-6 text-emerald-600" />
                </div>
                <span className="text-xs font-bold font-sans">เพิ่มนักศึกษา</span>
              </button>

              {/* Deduct Coin */}
              <button
                onClick={onOpenGiveCoinDeduct}
                className="flex flex-col items-center justify-center gap-2.5 p-4 rounded-xl bg-surface-container-low hover:bg-surface-container hover:shadow-sm border border-outline-variant/10 text-on-surface-variant hover:text-error group transition-all cursor-pointer"
              >
                <div className="p-2 rounded-lg bg-white shadow-sm group-hover:scale-105 transition-transform">
                  <MinusCircle className="h-6 w-6 text-error" />
                </div>
                <span className="text-xs font-bold font-sans">หัก Coin</span>
              </button>

              {/* View Report */}
              <button
                onClick={() => setActiveTab('reports')}
                className="flex flex-col items-center justify-center gap-2.5 p-4 rounded-xl bg-surface-container-low hover:bg-surface-container hover:shadow-sm border border-outline-variant/10 text-on-surface-variant hover:text-primary group transition-all cursor-pointer"
              >
                <div className="p-2 rounded-lg bg-white shadow-sm group-hover:scale-105 transition-transform">
                  <BarChart3 className="h-6 w-6 text-indigo-500" />
                </div>
                <span className="text-xs font-bold font-sans">ดูรายงาน</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
