import React, { useState } from 'react';
import { Settings, Save, Sparkles, RefreshCw, Eye, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const SettingsPanel: React.FC = () => {
  const [teacherName, setTeacherName] = useState('Prof. Sarah Jenkins');
  const [department, setDepartment] = useState('Computer Science');
  const [levelUpCost, setLevelUpCost] = useState(200);
  const [defaultBonus, setDefaultBonus] = useState(50);
  const [showSavedToast, setShowSavedToast] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSavedToast(true);
    setTimeout(() => {
      setShowSavedToast(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-on-background font-sans">
          ตั้งค่าข้อมูลอาจารย์ผู้สอน (Teacher Settings)
        </h2>
        <p className="text-sm text-on-surface-variant font-medium mt-1">
          ปรับแต่งเกณฑ์รางวัล โปรไฟล์คณะวิชา และการคำนวณขั้นเลเวลของนิสิตนักศึกษา
        </p>
      </div>

      {showSavedToast && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl flex items-center gap-2 shadow-sm"
        >
          <CheckCircle className="h-5 w-5 text-emerald-600" />
          <span className="text-xs font-bold">บันทึกสถิติและการตั้งค่าห้องเรียนเรียบร้อยแล้ว!</span>
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Settings form */}
        <div className="lg:col-span-2 bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4 border-b border-outline-variant/10 pb-3">
            <Settings className="h-5 w-5 text-primary" />
            <h3 className="text-base font-bold text-on-background font-sans">ข้อมูลส่วนตัวและกลุ่มการเรียน</h3>
          </div>

          <form onSubmit={handleSave} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Teacher name */}
              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1.5">
                  ชื่อ-นามสกุล อาจารย์ผู้สอน
                </label>
                <input
                  type="text"
                  value={teacherName}
                  onChange={(e) => setTeacherName(e.target.value)}
                  className="w-full rounded-lg border-none bg-surface-container p-2.5 text-xs text-on-surface font-semibold focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none"
                  required
                />
              </div>

              {/* Department */}
              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1.5">
                  สังกัดภาควิชา (Department)
                </label>
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full rounded-lg border-none bg-surface-container p-2.5 text-xs text-on-surface font-semibold focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none"
                  required
                />
              </div>
            </div>

            {/* Level Settings */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1.5">
                  เกณฑ์สะสม Coin ต่อ 1 เลเวล
                </label>
                <input
                  type="number"
                  value={levelUpCost}
                  onChange={(e) => setLevelUpCost(Number(e.target.value))}
                  className="w-full rounded-lg border-none bg-surface-container p-2.5 text-xs text-on-surface font-bold focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none"
                  required
                />
                <span className="text-[10px] text-on-surface-variant mt-1.5 block">
                  เช่น สะสมทุกๆ 200 Coins เท่ากับอัป 1 เลเวล (Level 2 = 200, Level 3 = 400)
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1.5">
                  ค่าโบนัสแจกเหรียญเริ่มต้น (Default Drop)
                </label>
                <input
                  type="number"
                  value={defaultBonus}
                  onChange={(e) => setDefaultBonus(Number(e.target.value))}
                  className="w-full rounded-lg border-none bg-surface-container p-2.5 text-xs text-on-surface font-bold focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none"
                  required
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end pt-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white text-xs font-bold px-4 py-2.5 rounded-lg shadow-md cursor-pointer"
              >
                <Save className="h-4 w-4" />
                <span>บันทึกการตั้งค่า</span>
              </button>
            </div>
          </form>
        </div>

        {/* Right side info block */}
        <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <Eye className="h-5 w-5 text-secondary" />
            <h3 className="text-base font-bold text-on-background font-sans">ภาพรวมโมเดล</h3>
          </div>

          <div className="text-xs text-on-surface-variant leading-relaxed space-y-3">
            <p>
              ระเบียบระบบเกณฑ์รางวัล ClassQuest Coin ออกแบบมาเพื่อกระตุ้นผู้เรียนในระดับอุดมศึกษา
              ผ่านโครงงานวิชาและการมีปฏิสัมพันธ์ร่วม (Classroom Gamification)
            </p>
            <div className="p-3 bg-indigo-50/50 rounded-xl text-primary font-semibold">
              ระดับการเข้าใช้งานระบบปัจจุบัน: โหมดพัฒนา (Development Sandbox Active)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
