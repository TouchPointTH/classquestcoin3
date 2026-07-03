import React, { useState } from 'react';
import { useApp } from './AppContext';
import { X, ClipboardList, Award, Terminal, BookOpen, Code, GraduationCap, Star, Trophy } from 'lucide-react';
import { motion } from 'motion/react';

interface CreateMissionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CreateMissionModal: React.FC<CreateMissionModalProps> = ({ isOpen, onClose }) => {
  const { classes, addMission } = useApp();

  const [title, setTitle] = useState('');
  const [classId, setClassId] = useState(classes[0]?.id || '');
  const [rewardCoins, setRewardCoins] = useState(100);
  const [daysLeft, setDaysLeft] = useState(5);
  const [iconName, setIconName] = useState('Award');
  const [showSuccess, setShowSuccess] = useState(false);

  if (!isOpen) return null;

  const iconPresets = [
    { name: 'Award', icon: Award },
    { name: 'Terminal', icon: Terminal },
    { name: 'BookOpen', icon: BookOpen },
    { name: 'Code', icon: Code },
    { name: 'GraduationCap', icon: GraduationCap },
    { name: 'Star', icon: Star },
    { name: 'Trophy', icon: Trophy }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !classId) return;

    addMission(title, classId, rewardCoins, daysLeft, iconName);

    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setTitle('');
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />

      {/* Modal Card */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="relative z-10 w-full max-w-md rounded-2xl border border-outline-variant/50 bg-surface-container-lowest p-6 shadow-2xl overflow-hidden"
      >
        {showSuccess && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-emerald-600 text-white z-20">
            <motion.div
              initial={{ scale: 0.5 }}
              animate={{ scale: [1, 1.2, 1] }}
              className="flex items-center justify-center h-16 w-16 bg-white/20 rounded-full mb-3"
            >
              <ClipboardList className="h-8 w-8 text-white animate-pulse" />
            </motion.div>
            <h3 className="text-xl font-bold font-sans">สร้างภารกิจสำเร็จแล้ว!</h3>
            <p className="text-sm opacity-80 mt-1">พร้อมให้นักศึกษาเข้าร่วมสะสม Coin</p>
          </div>
        )}

        <div className="flex items-center justify-between border-b border-outline-variant pb-4 mb-4">
          <div className="flex items-center gap-2">
            <ClipboardList className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-bold text-on-background font-sans">สร้างภารกิจใหม่</h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-on-surface-variant hover:bg-surface-container cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Mission Title */}
          <div>
            <label className="block text-xs font-semibold text-on-surface-variant mb-1">
              ชื่อภารกิจ
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-lg border-none bg-surface-container p-2.5 text-sm text-on-surface focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none"
              placeholder="เช่น ส่งรายงานความคืบหน้าโครงการ, พัฒนา API"
              required
            />
          </div>

          {/* Class Selection */}
          <div>
            <label className="block text-xs font-semibold text-on-surface-variant mb-1">
              ชั้นเรียนวิชาที่ได้รับสิทธิ์
            </label>
            <select
              value={classId}
              onChange={(e) => setClassId(e.target.value)}
              className="w-full rounded-lg border-none bg-surface-container p-2.5 text-sm text-on-surface focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none"
              required
            >
              {classes.map((cls) => (
                <option key={cls.id} value={cls.id}>
                  [{cls.code}] {cls.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Reward Coins */}
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                รางวัล (Coin)
              </label>
              <input
                type="number"
                min="10"
                max="5000"
                step="10"
                value={rewardCoins}
                onChange={(e) => setRewardCoins(Number(e.target.value))}
                className="w-full rounded-lg border-none bg-surface-container p-2.5 text-sm text-on-surface focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none"
                required
              />
            </div>

            {/* Days Left */}
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                ระยะเวลาส่ง (วัน)
              </label>
              <input
                type="number"
                min="1"
                max="100"
                value={daysLeft}
                onChange={(e) => setDaysLeft(Number(e.target.value))}
                className="w-full rounded-lg border-none bg-surface-container p-2.5 text-sm text-on-surface focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none"
                required
              />
            </div>
          </div>

          {/* Icon Selector */}
          <div>
            <label className="block text-xs font-semibold text-on-surface-variant mb-1">
              สัญลักษณ์ภารกิจ
            </label>
            <div className="flex gap-2 p-1.5 rounded-lg bg-surface-container justify-between">
              {iconPresets.map((preset) => {
                const IconComponent = preset.icon;
                const isSelected = iconName === preset.name;
                return (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => setIconName(preset.name)}
                    className={`p-2 rounded-md transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-primary text-white shadow-sm'
                        : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-background'
                    }`}
                  >
                    <IconComponent className="h-5 w-5" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 border-[1.5px] border-outline-variant text-on-surface-variant hover:bg-surface-container-low text-sm font-semibold rounded-lg transition-all cursor-pointer"
            >
              ยกเลิก
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 bg-primary hover:bg-primary-hover text-white text-sm font-semibold rounded-lg transition-all shadow-md shadow-indigo-100 cursor-pointer"
            >
              สร้างภารกิจ
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
