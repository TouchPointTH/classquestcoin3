import React, { useState } from 'react';
import { useApp } from './AppContext';
import { X, Coins, Plus, Minus, Check } from 'lucide-react';
import { motion } from 'motion/react';

interface GiveCoinModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedStudentId?: string;
}

export const GiveCoinModal: React.FC<GiveCoinModalProps> = ({
  isOpen,
  onClose,
  preselectedStudentId
}) => {
  const { students, giveCoins, deductCoins } = useApp();
  
  const [studentId, setStudentId] = useState(preselectedStudentId || (students[0]?.id || ''));
  const [isDeduct, setIsDeduct] = useState(false);
  const [amount, setAmount] = useState<number>(50);
  const [reason, setReason] = useState('ส่งงานตรงเวลา');
  const [showSuccessParticles, setShowSuccessParticles] = useState(false);

  if (!isOpen) return null;

  const presets = isDeduct
    ? [
        { label: 'ขาดเรียนโดยไม่แจ้งล่วงหน้า', amount: 50, reason: 'ขาดเรียนโดยไม่แจ้งล่วงหน้า' },
        { label: 'พฤติกรรมไม่เหมาะสม', amount: 30, reason: 'พฤติกรรมไม่เหมาะสมในชั้นเรียน' },
        { label: 'ไม่ส่งการบ้านตามกำหนด', amount: 20, reason: 'ไม่ส่งงานตามสัปดาห์กำหนด' }
      ]
    : [
        { label: 'ส่งงานตรงเวลา (+50)', amount: 50, reason: 'ส่งงานตรงเวลา' },
        { label: 'ตอบคำถามในห้องเรียน (+20)', amount: 20, reason: 'ตอบคำถามในห้องเรียน' },
        { label: 'ช่วยอธิบายบทเรียนเพื่อน (+100)', amount: 100, reason: 'ช่วยสอนเพื่อนเขียนโปรแกรม' },
        { label: 'เข้าร่วมสัมมนานอกเวลา (+150)', amount: 150, reason: 'เข้าร่วมสัมมนาคอมพิวเตอร์นอกเวลา' }
      ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentId || amount <= 0) return;

    if (isDeduct) {
      deductCoins(studentId, amount, reason);
    } else {
      giveCoins(studentId, amount, reason);
    }

    // Trigger success visual effect
    setShowSuccessParticles(true);
    setTimeout(() => {
      setShowSuccessParticles(false);
      onClose();
    }, 1200);
  };

  const handlePresetClick = (presetAmount: number, presetReason: string) => {
    setAmount(presetAmount);
    setReason(presetReason);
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
        className="relative z-10 w-full max-w-lg rounded-2xl border border-outline-variant/50 bg-surface-container-lowest p-6 shadow-2xl overflow-hidden"
      >
        {/* Confetti or Particle Effect during success */}
        {showSuccessParticles && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-primary/95 text-white z-20">
            <motion.div
              initial={{ scale: 0.5 }}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.5 }}
              className="flex items-center justify-center h-16 w-16 bg-white/20 rounded-full mb-3"
            >
              <Coins className="h-8 w-8 text-yellow-300 animate-bounce" />
            </motion.div>
            <h3 className="text-xl font-bold font-sans">
              {isDeduct ? 'หัก Coin สำเร็จแล้ว!' : 'มอบ Coin สำเร็จแล้ว!'}
            </h3>
            <p className="text-sm opacity-80 mt-1">
              {isDeduct ? `หัก ${amount} Coins` : `มอบ ${amount} Coins ให้แก่นักเรียน`}
            </p>
          </div>
        )}

        <div className="flex items-center justify-between border-b border-outline-variant pb-4 mb-4">
          <div className="flex items-center gap-2">
            <Coins className="h-5 w-5 text-gold animate-pulse" />
            <h2 className="text-lg font-bold text-on-background font-sans">
              {isDeduct ? 'หัก Coin นักศึกษา' : 'มอบ Coin แก่นักศึกษา'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-on-surface-variant hover:bg-surface-container cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Give or Deduct Toggle */}
          <div className="flex rounded-lg bg-surface-container p-1">
            <button
              type="button"
              onClick={() => setIsDeduct(false)}
              className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                !isDeduct
                  ? 'bg-surface-container-lowest text-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-background'
              }`}
            >
              <Plus className="h-3 w-3 inline mr-1" />
              ให้ Coin
            </button>
            <button
              type="button"
              onClick={() => setIsDeduct(true)}
              className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                isDeduct
                  ? 'bg-surface-container-lowest text-error shadow-sm'
                  : 'text-on-surface-variant hover:text-on-background'
              }`}
            >
              <Minus className="h-3 w-3 inline mr-1" />
              หัก Coin
            </button>
          </div>

          {/* Student Selection */}
          <div>
            <label className="block text-xs font-semibold text-on-surface-variant mb-1">
              เลือกนักศึกษา
            </label>
            <select
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              className="w-full rounded-lg border-none bg-surface-container p-2.5 text-sm text-on-surface focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none"
              required
            >
              {students.map((std) => (
                <option key={std.id} value={std.id}>
                  [{std.studentId}] {std.name} ({std.coins} Coins)
                </option>
              ))}
            </select>
          </div>

          {/* Amount and Reason */}
          <div className="grid grid-cols-3 gap-4">
            <div className="col-span-1">
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                จำนวน Coin
              </label>
              <input
                type="number"
                min="5"
                max="1000"
                step="5"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full rounded-lg border-none bg-surface-container p-2.5 text-sm text-center font-bold text-on-surface focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none"
                required
              />
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                สาเหตุ / คำอธิบาย
              </label>
              <input
                type="text"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full rounded-lg border-none bg-surface-container p-2.5 text-sm text-on-surface focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none"
                required
                placeholder="ระบุสาเหตุ..."
              />
            </div>
          </div>

          {/* Presets Grid */}
          <div>
            <span className="block text-[11px] font-bold text-on-surface-variant uppercase tracking-wider mb-2">
              ทางลัดกิจกรรมยอดนิยม
            </span>
            <div className="grid grid-cols-2 gap-2">
              {presets.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handlePresetClick(preset.amount, preset.reason)}
                  className="flex flex-col text-left p-2 rounded-lg bg-surface-container-low border border-outline-variant/20 hover:border-primary/40 hover:bg-surface-container transition-all text-xs cursor-pointer group"
                >
                  <span className="font-semibold text-on-background group-hover:text-primary">
                    {preset.label}
                  </span>
                  <span className="text-[10px] text-on-surface-variant mt-0.5">
                    {isDeduct ? '-' : '+'}{preset.amount} Coins
                  </span>
                </button>
              ))}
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
              className={`flex-1 py-2.5 text-white text-sm font-semibold rounded-lg transition-all shadow-md cursor-pointer ${
                isDeduct ? 'bg-error hover:bg-red-700 shadow-red-200' : 'bg-primary hover:bg-primary-hover shadow-indigo-100'
              }`}
            >
              {isDeduct ? 'ยืนยันหัก Coin' : 'ยืนยันมอบ Coin'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
