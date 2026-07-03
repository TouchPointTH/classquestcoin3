import React, { useState } from 'react';
import { useApp } from './AppContext';
import { Coins, Sparkles, School, HelpCircle, ArrowUpRight, CheckCircle, Info } from 'lucide-react';
import { motion } from 'motion/react';

export const CoinManagementPanel: React.FC = () => {
  const { classes, students, giveCoins } = useApp();

  const [selectedClassId, setSelectedClassId] = useState(classes[0]?.id || '');
  const [reason, setReason] = useState('เข้าเรียนตรงเวลาในสัปดาห์นี้');
  const [amount, setAmount] = useState<number>(50);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleMassAward = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClassId || amount <= 0) return;

    // Find class details
    const targetClass = classes.find((c) => c.id === selectedClassId);
    if (!targetClass) return;

    // Filter students belonging to this class
    const classStudents = students.filter((s) => s.classId === selectedClassId);

    if (classStudents.length === 0) {
      alert('ไม่พบรายชื่อนักศึกษาในชั้นเรียนนี้ที่จะแจกเหรียญ');
      return;
    }

    // Award coins to all students in the class
    classStudents.forEach((std) => {
      giveCoins(std.id, amount, reason);
    });

    setSuccessMessage(
      `ดำเนินการแจกเหรียญสำเร็จ! มอบ +${amount} Coins แก่นักเรียนชั้นเรียน [${targetClass.code}] รวมทั้งหมด ${classStudents.length} คน เรียบร้อยแล้ว!`
    );

    // Clear alert after timeout
    setTimeout(() => {
      setSuccessMessage(null);
      setReason('เข้าเรียนตรงเวลาในสัปดาห์นี้');
      setAmount(50);
    }, 4000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-on-background font-sans">
          ระบบจัดการเหรียญและแจกแต้มกลุ่ม (Coin Distribution)
        </h2>
        <p className="text-sm text-on-surface-variant font-medium mt-1">
          อำนวยความสะดวกให้ผู้สอนสามารถแจกเหรียญรายกลุ่ม มอบโบนัส และจัดการแต้มในระบบห้องเรียนพร้อมกัน
        </p>
      </div>

      {successMessage && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl flex items-start gap-3 shadow-sm"
        >
          <CheckCircle className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
          <div className="text-xs font-semibold leading-relaxed">{successMessage}</div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side Form */}
        <div className="lg:col-span-2 rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4 border-b border-outline-variant/20 pb-3">
            <Coins className="h-5 w-5 text-gold animate-coin" />
            <h3 className="text-base font-bold text-on-background font-sans">
              แจกเหรียญยกชั้นเรียน (Class-wide Coin Drop)
            </h3>
          </div>

          <form onSubmit={handleMassAward} className="space-y-5">
            {/* Class Selection */}
            <div>
              <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1.5">
                เลือกชั้นเรียนวิชาเป้าหมาย
              </label>
              <div className="relative">
                <School className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-on-surface-variant" />
                <select
                  value={selectedClassId}
                  onChange={(e) => setSelectedClassId(e.target.value)}
                  className="w-full rounded-lg border-none bg-surface-container py-2.5 pl-10 pr-4 text-sm text-on-surface font-semibold focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none cursor-pointer"
                  required
                >
                  {classes.map((cls) => (
                    <option key={cls.id} value={cls.id}>
                      [{cls.code}] {cls.name} ({students.filter((s) => s.classId === cls.id).length} คน)
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Amount */}
              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1.5">
                  จำนวนเหรียญโบนัส
                </label>
                <input
                  type="number"
                  min="5"
                  max="1000"
                  step="5"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full rounded-lg border-none bg-surface-container p-2.5 text-sm text-on-surface focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none font-bold text-center"
                  required
                />
              </div>

              {/* Reason */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1.5">
                  สาเหตุ / กิจกรรมร่วม
                </label>
                <input
                  type="text"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full rounded-lg border-none bg-surface-container p-2.5 text-sm text-on-surface focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none font-medium"
                  placeholder="เช่น ทำกิจกรรมกลุ่มเชิงปฏิบัติการพรีเซนต์โครงงาน"
                  required
                />
              </div>
            </div>

            {/* Warning info */}
            <div className="p-3.5 bg-amber-50/50 border border-amber-100 rounded-xl flex gap-2.5 text-xs text-amber-800">
              <Info className="h-4.5 w-4.5 text-amber-600 flex-shrink-0" />
              <div>
                <span className="font-bold">หมายเหตุสำคัญ:</span>{' '}
                การทำรายการจะส่งเหรียญตรงหาทุกคนในกลุ่มที่คัดเลือกแบบเรียลไทม์ และระบบจะบันทึกลงใน Audit Log
                เป็นรายบุคคลโดยอัตโนมัติ
              </div>
            </div>

            {/* Actions */}
            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white text-sm font-bold px-5 py-2.5 rounded-lg shadow-md transition-all cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                <span>ยืนยันเริ่มกระจาย Coin</span>
              </button>
            </div>
          </form>
        </div>

        {/* Right Side tips / help */}
        <div className="rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-6 shadow-sm space-y-4 h-full">
          <div className="flex items-center gap-2 mb-2">
            <HelpCircle className="h-5 w-5 text-secondary" />
            <h3 className="text-base font-bold text-on-background font-sans">
              แนวทางกำหนดเกณฑ์เหรียญ
            </h3>
          </div>

          <div className="space-y-4 text-xs leading-relaxed text-on-surface-variant">
            <div className="p-3 bg-surface-container-low rounded-xl">
              <strong className="text-on-background block mb-1">🎯 กิจกรรมทั่วไป (20 - 50 Coins)</strong>
              ช่วยตอบคำถามสุ่มท้ายคลาส, มาร่วมคลาสตามกำหนดเวลาเรียนปกติ หรือส่งแบบฝึกหัดครบถ้วน
            </div>
            <div className="p-3 bg-surface-container-low rounded-xl">
              <strong className="text-on-background block mb-1">⭐ ผลงานดีเด่น (80 - 150 Coins)</strong>
              เป็นตัวแทนตอบคำถามหลัก, ช่วยสอนเพื่อนเขียนโปรแกรมแก้โจทย์ติดขัด, หรือคิดสร้างสรรค์โครงงานเด่น
            </div>
            <div className="p-3 bg-surface-container-low rounded-xl">
              <strong className="text-on-background block mb-1">🏆 ชนะภารกิจหลัก (200 - 500 Coins)</strong>
              ได้รับรางวัลในการประกวด Hackathon ประจำสัปดาห์ หรือนำเสนอผลงานวิจัยระดับสูงปลายภาคเรียน
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
