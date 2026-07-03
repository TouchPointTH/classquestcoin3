import React, { useState } from 'react';
import { useApp } from './AppContext';
import {
  ClipboardList,
  Plus,
  Star,
  Terminal,
  BookOpen,
  CheckCircle2,
  Clock,
  Sparkles,
  Trophy,
  Award,
  Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const MissionsPanel: React.FC = () => {
  const { missions, classes, addMission, completeMission } = useApp();

  const [showAddForm, setShowAddForm] = useState(false);
  const [title, setTitle] = useState('');
  const [classId, setClassId] = useState(classes[0]?.id || '');
  const [rewardCoins, setRewardCoins] = useState(100);
  const [daysLeft, setDaysLeft] = useState(5);
  const [iconName, setIconName] = useState('Award');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !classId) return;

    addMission(title, classId, rewardCoins, daysLeft, iconName);

    // Reset Form
    setTitle('');
    setShowAddForm(false);
  };

  const getMissionIcon = (name: string) => {
    switch (name) {
      case 'Award': return <Award className="h-5 w-5 text-indigo-600" />;
      case 'Terminal': return <Terminal className="h-5 w-5 text-indigo-600" />;
      case 'BookOpen': return <BookOpen className="h-5 w-5 text-indigo-600" />;
      default: return <Trophy className="h-5 w-5 text-indigo-600" />;
    }
  };

  // Stats
  const activeMissions = missions.filter((m) => m.status === 'active');
  const completedMissions = missions.filter((m) => m.status === 'completed');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-on-background font-sans">
            ภารกิจและชาเลนจ์วิชาการ (Academic Missions)
          </h2>
          <p className="text-sm text-on-surface-variant font-medium mt-1">
            สร้างภารกิจรายสัปดาห์ โครงงานพิเศษ หรือโจทย์ท้าทาย เพื่อสนับสนุนการเรียนรู้
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white text-sm font-bold px-4 py-2.5 rounded-lg shadow-sm transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>สร้างภารกิจใหม่</span>
        </button>
      </div>

      {/* Add Mission inline Form */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="p-5 bg-surface-container-lowest border border-outline-variant/40 rounded-2xl shadow-sm overflow-hidden"
          >
            <h3 className="text-sm font-bold text-on-background mb-3">ตั้งค่ารายละเอียดภารกิจ</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                    หัวข้อภารกิจ (Mission Title)
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="เช่น ส่งโครงงานและนำเสนอระดับสูง CS401"
                    className="w-full rounded-lg border-none bg-surface-container p-2.5 text-xs text-on-surface focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                    เป้าหมายชั้นเรียน
                  </label>
                  <select
                    value={classId}
                    onChange={(e) => setClassId(e.target.value)}
                    className="w-full rounded-lg border-none bg-surface-container p-2.5 text-xs text-on-surface focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none cursor-pointer"
                    required
                  >
                    {classes.map((cls) => (
                      <option key={cls.id} value={cls.id}>
                        [{cls.code}] {cls.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                    คะแนนรางวัล (Coins)
                  </label>
                  <input
                    type="number"
                    min="10"
                    max="5000"
                    step="10"
                    value={rewardCoins}
                    onChange={(e) => setRewardCoins(Number(e.target.value))}
                    className="w-full rounded-lg border-none bg-surface-container p-2.5 text-xs text-on-surface focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                    เหลือระยะเวลา (วัน)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={daysLeft}
                    onChange={(e) => setDaysLeft(Number(e.target.value))}
                    className="w-full rounded-lg border-none bg-surface-container p-2.5 text-xs text-on-surface focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                    สัญลักษณ์ (Icon)
                  </label>
                  <select
                    value={iconName}
                    onChange={(e) => setIconName(e.target.value)}
                    className="w-full rounded-lg border-none bg-surface-container p-2.5 text-xs text-on-surface focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none cursor-pointer"
                    required
                  >
                    <option value="Award">Award Badge</option>
                    <option value="Terminal">Terminal Coding</option>
                    <option value="BookOpen">Book Study</option>
                    <option value="Trophy">Trophy Win</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2 border border-outline-variant text-on-surface-variant rounded-lg text-xs font-bold hover:bg-surface-container-low cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary text-white rounded-lg text-xs font-bold hover:bg-primary-hover cursor-pointer"
                >
                  สร้างภารกิจ
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick Statistics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-surface-container-lowest p-5 border border-outline-variant/30 rounded-2xl">
        <div className="space-y-1">
          <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block">กำลังดำเนินอยู่</span>
          <span className="text-xl font-extrabold text-on-background">{activeMissions.length} ชาเลนจ์</span>
        </div>
        <div className="space-y-1">
          <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block">สำเร็จแล้วทั้งหมด</span>
          <span className="text-xl font-extrabold text-emerald-600">{completedMissions.length} ชาเลนจ์</span>
        </div>
        <div className="space-y-1">
          <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block">พูลเหรียญรวมสูงสุด</span>
          <span className="text-xl font-extrabold text-amber-700">1,500 Coins</span>
        </div>
        <div className="space-y-1">
          <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block">อัตราการร่วมเฉลี่ย</span>
          <span className="text-xl font-extrabold text-primary">87% ประสบผล</span>
        </div>
      </div>

      {/* Grid of Missions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {missions.map((mis) => (
          <div
            key={mis.id}
            className={`rounded-2xl border p-5 shadow-sm transition-all relative ${
              mis.status === 'completed'
                ? 'bg-slate-50/50 border-slate-200/50'
                : 'bg-surface-container-lowest border-outline-variant/30 hover:shadow-md'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                  mis.status === 'completed' ? 'bg-slate-200 text-slate-500' : 'bg-primary/10 text-primary'
                }`}>
                  {getMissionIcon(mis.iconName)}
                </div>
                <div>
                  <h3 className={`font-bold text-sm ${mis.status === 'completed' ? 'text-slate-500 line-through' : 'text-on-background'}`}>
                    {mis.title}
                  </h3>
                  <span className="inline-block text-[9px] font-extrabold uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-700 mt-1.5">
                    ชั้นเรียน: {mis.classCode}
                  </span>
                </div>
              </div>

              {/* Status Badge */}
              <div className="text-right">
                <span className={`inline-flex items-center text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                  mis.status === 'completed' ? 'bg-slate-100 text-slate-500' : 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                }`}>
                  {mis.status === 'completed' ? 'เสร็จสิ้น' : 'ท้าทายอยู่'}
                </span>
              </div>
            </div>

            {/* Bottom details */}
            <div className="flex items-center justify-between border-t border-outline-variant/10 mt-5 pt-3.5 text-xs">
              <div className="flex items-center gap-3">
                <span className="text-amber-700 font-extrabold">+{mis.rewardCoins} Coins</span>
                {mis.status === 'active' && (
                  <span className="text-on-surface-variant font-medium flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    เหลือ {mis.daysLeft} วัน
                  </span>
                )}
              </div>

              {mis.status === 'active' && (
                <button
                  onClick={() => {
                    if (confirm(`คุณต้องการยืนยันปิดภารกิจ "${mis.title}" นี้หรือไม่? นักศึกษาทั้งหมดในคลาสจะได้รับคนละ ${mis.rewardCoins} Coins ทันที!`)) {
                      completeMission(mis.id);
                    }
                  }}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                >
                  ปิด & มอบรางวัล
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
