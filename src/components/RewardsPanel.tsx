import React, { useState } from 'react';
import { useApp } from './AppContext';
import {
  Trophy,
  Plus,
  Coffee,
  Calendar,
  FilePen,
  Film,
  Cookie,
  Award,
  Check,
  X,
  Clock,
  CheckCircle,
  AlertCircle,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const RewardsPanel: React.FC = () => {
  const { rewards, addReward, redemptions, approveRedemption, rejectRedemption } = useApp();

  const [showAddForm, setShowAddForm] = useState(false);
  const [title, setTitle] = useState('');
  const [coinCost, setCoinCost] = useState(150);
  const [stock, setStock] = useState(10);
  const [category, setCategory] = useState('วิชาการ');
  const [iconName, setIconName] = useState('Coffee');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    addReward(title, coinCost, stock, iconName, category);

    // Reset
    setTitle('');
    setShowAddForm(false);
  };

  const getRewardIcon = (name: string) => {
    switch (name) {
      case 'Coffee': return <Coffee className="h-5 w-5 text-amber-600" />;
      case 'Calendar': return <Calendar className="h-5 w-5 text-blue-600" />;
      case 'FilePen': return <FilePen className="h-5 w-5 text-rose-600" />;
      case 'Film': return <Film className="h-5 w-5 text-indigo-600" />;
      case 'Cookie': return <Cookie className="h-5 w-5 text-orange-600" />;
      default: return <Award className="h-5 w-5 text-primary" />;
    }
  };

  // Filter redemptions
  const pendingRedemptions = redemptions.filter((r) => r.status === 'pending');
  const pastRedemptions = redemptions.filter((r) => r.status !== 'pending').slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-on-background font-sans">
            คลังรางวัลและการแลกของรางวัล (Rewards & Shop)
          </h2>
          <p className="text-sm text-on-surface-variant font-medium mt-1">
            สร้างของรางวัลในวิชาเรียน และอนุมัติการขอแลกสิทธิ์ประโยชน์ของนักศึกษา
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white text-sm font-bold px-4 py-2.5 rounded-lg shadow-sm transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>เพิ่มของรางวัลใหม่</span>
        </button>
      </div>

      {/* Add Reward Inline Form */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="p-5 bg-surface-container-lowest border border-outline-variant/40 rounded-2xl shadow-sm overflow-hidden"
          >
            <h3 className="text-sm font-bold text-on-background mb-3">กรอกรายละเอียดของรางวัล</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                    ชื่อของรางวัล (Reward Title)
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="เช่น ปากกาเขียนโค้ดวิชาการ, สิทธิ์ขยายเวลางาน 3 วัน"
                    className="w-full rounded-lg border-none bg-surface-container p-2.5 text-xs text-on-surface focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                    ประเภทหมวดหมู่
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-lg border-none bg-surface-container p-2.5 text-xs text-on-surface focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none cursor-pointer"
                    required
                  >
                    <option value="วิชาการ">วิชาการ (Academic)</option>
                    <option value="เครื่องดื่ม">เครื่องดื่ม (Drinks)</option>
                    <option value="อาหาร">อาหาร (Food)</option>
                    <option value="ไลฟ์สไตล์">ไลฟ์สไตล์ (Lifestyle)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                    คะแนนที่ใช้แลก (Coins)
                  </label>
                  <input
                    type="number"
                    min="10"
                    max="10000"
                    step="10"
                    value={coinCost}
                    onChange={(e) => setCoinCost(Number(e.target.value))}
                    className="w-full rounded-lg border-none bg-surface-container p-2.5 text-xs text-on-surface focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                    จำนวนในสต็อก (ชิ้น)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="1000"
                    value={stock}
                    onChange={(e) => setStock(Number(e.target.value))}
                    className="w-full rounded-lg border-none bg-surface-container p-2.5 text-xs text-on-surface focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                    สัญลักษณ์รูปไอคอน
                  </label>
                  <select
                    value={iconName}
                    onChange={(e) => setIconName(e.target.value)}
                    className="w-full rounded-lg border-none bg-surface-container p-2.5 text-xs text-on-surface focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none cursor-pointer"
                    required
                  >
                    <option value="Coffee">Coffee (กาแฟ)</option>
                    <option value="Calendar">Calendar (ปฏิทิน)</option>
                    <option value="FilePen">Exam Pass (สอบแก้ตัว)</option>
                    <option value="Film">Movie Ticket (ตั๋วหนัง)</option>
                    <option value="Cookie">Cookie (คุกกี้)</option>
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
                  บันทึกรางวัล
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left wider part: Shop catalog */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-base font-bold text-on-background flex items-center gap-2">
            <Trophy className="h-5 w-5 text-gold" />
            <span>รายการของรางวัลในคลังวิชาเรียน</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {rewards.map((rew) => (
              <div
                key={rew.id}
                className="flex items-center gap-4 p-4 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 shadow-sm relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-12 h-12 bg-slate-500/5 rounded-bl-full" />
                
                {/* Icon block */}
                <div className="flex-shrink-0 h-12 w-12 rounded-xl bg-slate-100 flex items-center justify-center border border-slate-200">
                  {getRewardIcon(rew.iconName)}
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">
                    {rew.category}
                  </span>
                  <h4 className="font-bold text-xs text-on-background mt-1.5 truncate">
                    {rew.title}
                  </h4>
                  <div className="flex justify-between items-center mt-2.5">
                    <span className="text-amber-700 font-extrabold text-xs flex items-center gap-0.5">
                      <Sparkles className="h-3.5 w-3.5 text-gold" />
                      {rew.coinCost} Coins
                    </span>
                    <span className="text-[10px] text-on-surface-variant font-medium">
                      เหลือในคลัง: <strong className="text-on-background">{rew.stock}</strong> ชิ้น
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right narrower part: Pending Requests Queue */}
        <div className="space-y-6">
          <h3 className="text-base font-bold text-on-background flex items-center gap-2">
            <Clock className="h-5 w-5 text-rose-500" />
            <span>คำร้องรอการอนุมัติแลกรางวัล</span>
          </h3>

          <div className="space-y-3">
            {pendingRedemptions.length === 0 ? (
              <div className="p-6 bg-surface-container-lowest border border-outline-variant/20 rounded-2xl text-center text-xs text-on-surface-variant">
                ไม่มีคำขอแลกรางวัลค้างพิจารณา
              </div>
            ) : (
              pendingRedemptions.map((red) => (
                <div
                  key={red.id}
                  className="p-4 bg-surface-container-lowest border border-outline-variant/30 rounded-2xl shadow-sm flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-xs text-on-background">{red.studentName}</h4>
                      <span className="text-[11px] font-extrabold text-amber-700">{red.coinCost} Coins</span>
                    </div>
                    <p className="text-[11px] text-on-surface-variant leading-normal">
                      ขอแลก: <strong className="text-on-background">{red.rewardTitle}</strong>
                    </p>
                  </div>

                  <div className="flex gap-2 border-t border-slate-100 pt-3">
                    <button
                      onClick={() => approveRedemption(red.id)}
                      className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[10px] font-bold flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Check className="h-3 w-3" />
                      อนุมัติ
                    </button>
                    <button
                      onClick={() => rejectRedemption(red.id)}
                      className="py-1.5 px-3 border border-outline-variant text-on-surface-variant hover:bg-red-50 hover:text-error rounded-lg text-[10px] font-bold flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <X className="h-3 w-3" />
                      ปฏิเสธ
                    </button>
                  </div>
                </div>
              ))
            )}

            {/* Past Redemptions History */}
            {pastRedemptions.length > 0 && (
              <div className="pt-4 border-t border-outline-variant/20">
                <h4 className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2">
                  ประวัติอนุมัติล่าสุด
                </h4>
                <div className="space-y-2">
                  {pastRedemptions.map((red) => (
                    <div key={red.id} className="p-2.5 bg-surface-container-low/40 rounded-xl flex items-center justify-between text-xs">
                      <div>
                        <strong className="text-on-background block truncate max-w-[150px]">{red.studentName}</strong>
                        <span className="text-[10px] text-on-surface-variant truncate block max-w-[150px]">{red.rewardTitle}</span>
                      </div>
                      <span className={`text-[10px] font-bold uppercase ${
                        red.status === 'approved' ? 'text-emerald-600' : 'text-error'
                      }`}>
                        {red.status === 'approved' ? 'สำเร็จ' : 'ปฏิเสธ'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
