import React, { useState } from 'react';
import { useApp } from './AppContext';
import { School, Plus, Trash2, Users, ArrowRight, ClipboardList } from 'lucide-react';
import { motion } from 'motion/react';

export const ClassesPanel: React.FC = () => {
  const { classes, addClass, deleteClass, students } = useApp();
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code || !name) return;
    addClass(code, name);
    setCode('');
    setName('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-on-background font-sans">
            การจัดการชั้นเรียน (Classes Management)
          </h2>
          <p className="text-sm text-on-surface-variant font-medium mt-1">
            สร้าง จัดหมวดหมู่ และติดตามสถิติรายห้องเรียนวิชา
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white text-sm font-bold px-4 py-2.5 rounded-lg shadow-sm transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>เพิ่มชั้นเรียนใหม่</span>
        </button>
      </div>

      {/* Add Class Inline Form */}
      {showAddForm && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-5 bg-surface-container-lowest border border-outline-variant/40 rounded-2xl shadow-sm max-w-xl"
        >
          <h3 className="text-sm font-bold text-on-background mb-3">กรอกข้อมูลชั้นเรียน</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                  รหัสวิชา (Code)
                </label>
                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="เช่น CS401"
                  className="w-full rounded-lg border-none bg-surface-container p-2.5 text-xs text-on-surface focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none"
                  required
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                  ชื่อวิชา (Class Name)
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="เช่น วิชาวิทยาการคอมพิวเตอร์ระดับสูง"
                  className="w-full rounded-lg border-none bg-surface-container p-2.5 text-xs text-on-surface focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none"
                  required
                />
              </div>
            </div>
            <div className="flex gap-2.5 justify-end pt-2">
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
                บันทึกชั้นเรียน
              </button>
            </div>
          </form>
        </motion.div>
      )}

      {/* Grid of Classes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {classes.map((cls) => {
          // Find students in this class
          const classStudents = students.filter((s) => s.classId === cls.id);
          const totalClassCoins = classStudents.reduce((sum, s) => sum + s.coins, 0);
          const averageCoins = classStudents.length > 0 ? Math.round(totalClassCoins / classStudents.length) : 0;

          return (
            <div
              key={cls.id}
              className="group relative overflow-hidden rounded-2xl border border-outline-variant/30 bg-surface-container-lowest shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              style={{ borderTop: `4px solid ${cls.color}` }}
            >
              {/* Card Body */}
              <div className="p-5 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span
                      className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full text-white tracking-wider"
                      style={{ backgroundColor: cls.color }}
                    >
                      {cls.code}
                    </span>
                    <h3 className="text-base font-bold text-on-background mt-2 line-clamp-1">
                      {cls.name}
                    </h3>
                  </div>
                  
                  {/* Delete Button */}
                  <button
                    onClick={() => {
                      if (confirm(`คุณต้องการลบชั้นเรียน ${cls.code} หรือไม่? นักศึกษาในคลาสจะถูกลบไปด้วย`)) {
                        deleteClass(cls.id);
                      }
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1.5 text-on-surface-variant hover:text-error hover:bg-red-50 rounded-lg transition-all cursor-pointer"
                    title="ลบชั้นเรียน"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-4 bg-surface-container-low/50 p-3 rounded-xl text-xs">
                  <div className="space-y-1">
                    <span className="text-on-surface-variant font-medium block">นักศึกษา</span>
                    <span className="font-extrabold text-on-background flex items-center gap-1 text-sm">
                      <Users className="h-4 w-4 text-slate-500" />
                      {classStudents.length} คน
                    </span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-on-surface-variant font-medium block">เฉลี่ยต่อคน</span>
                    <span className="font-extrabold text-amber-700 text-sm">
                      {averageCoins} Coins
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Action footer */}
              <div className="border-t border-outline-variant/10 px-5 py-3.5 bg-surface-bright flex justify-between items-center text-xs">
                <span className="text-on-surface-variant font-medium">รวมเหรียญในคลาส: <strong className="text-on-background">{totalClassCoins}</strong></span>
                <span
                  className="text-secondary font-bold inline-flex items-center gap-1 hover:underline transition-all cursor-pointer"
                  onClick={() => alert(`คลาสนี้มีรหัสชั้นเรียนคือ: ${cls.id}\nพร้อมเชื่อมต่อระบบการบ้านออนไลน์`)}
                >
                  <span>ตั้งค่าภารกิจคลาส</span>
                  <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
