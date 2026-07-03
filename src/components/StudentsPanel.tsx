import React, { useState } from 'react';
import { useApp } from './AppContext';
import { Users, Plus, Trash2, Search, Award, Mail, ChevronRight, GraduationCap, ArrowUpRight, ArrowDownRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const StudentsPanel: React.FC = () => {
  const { students, classes, addStudent, deleteStudent, giveCoins, deductCoins } = useApp();

  const [selectedClassId, setSelectedClassId] = useState('all');
  const [filterQuery, setFilterQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  // Form Fields
  const [name, setName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [classId, setClassId] = useState(classes[0]?.id || '');
  const [email, setEmail] = useState('');

  // Quick Coin Adjustments state
  const [adjustingStudentId, setAdjustingStudentId] = useState<string | null>(null);
  const [adjustAmount, setAdjustAmount] = useState<number>(50);
  const [adjustReason, setAdjustReason] = useState('ผลงานดีเด่นในห้องเรียน');

  const handleAddStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !studentId || !classId || !email) return;

    addStudent(name, studentId, classId, email);

    // Reset Form
    setName('');
    setStudentId('');
    setEmail('');
    setShowAddForm(false);
  };

  const handleQuickAdjustCoins = (studentId: string, isDeduct: boolean) => {
    if (isDeduct) {
      deductCoins(studentId, adjustAmount, adjustReason || 'หักแต้มวินัยป้อนเข้าระบบ');
    } else {
      giveCoins(studentId, adjustAmount, adjustReason || 'ให้คะแนนพิเศษผลงานเสริม');
    }
    setAdjustingStudentId(null);
    setAdjustReason('ผลงานดีเด่นในห้องเรียน');
    setAdjustAmount(50);
  };

  // Filter logic
  const filteredStudents = students.filter((std) => {
    const matchesClass = selectedClassId === 'all' || std.classId === selectedClassId;
    const matchesQuery =
      std.name.toLowerCase().includes(filterQuery.toLowerCase()) ||
      std.studentId.includes(filterQuery) ||
      std.email.toLowerCase().includes(filterQuery.toLowerCase());
    return matchesClass && matchesQuery;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-on-background font-sans">
            ทะเบียนและข้อมูลนักศึกษา (Students Directory)
          </h2>
          <p className="text-sm text-on-surface-variant font-medium mt-1">
            ค้นหา ตรวจสอบเหรียญสะสม และปรับเปลี่ยนคะแนนเป็นรายบุคคล
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white text-sm font-bold px-4 py-2.5 rounded-lg shadow-sm transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>เพิ่มนักศึกษาใหม่</span>
        </button>
      </div>

      {/* Add Student Slide-down Form */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="p-5 bg-surface-container-lowest border border-outline-variant/40 rounded-2xl shadow-sm overflow-hidden"
          >
            <h3 className="text-sm font-bold text-on-background mb-3">กรอกข้อมูลผู้สมัครเข้าเรียน</h3>
            <form onSubmit={handleAddStudentSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                  ชื่อ-นามสกุล (Thai Name)
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="เช่น สมศักดิ์ แสนสุข"
                  className="w-full rounded-lg border-none bg-surface-container p-2.5 text-xs text-on-surface focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                  รหัสประจำตัวนักศึกษา (Student ID)
                </label>
                <input
                  type="text"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  placeholder="เช่น 65010099"
                  className="w-full rounded-lg border-none bg-surface-container p-2.5 text-xs text-on-surface focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                  จัดกลุ่มเข้าชั้นเรียน
                </label>
                <select
                  value={classId}
                  onChange={(e) => setClassId(e.target.value)}
                  className="w-full rounded-lg border-none bg-surface-container p-2.5 text-xs text-on-surface focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none"
                  required
                >
                  {classes.map((cls) => (
                    <option key={cls.id} value={cls.id}>
                      [{cls.code}] {cls.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                  อีเมลมหาวิทยาลัย (Email)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="username@university.ac.th"
                  className="w-full rounded-lg border-none bg-surface-container p-2.5 text-xs text-on-surface focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none"
                  required
                />
              </div>
              <div className="md:col-span-4 flex justify-end gap-2.5 pt-2">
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
                  บันทึกข้อมูล
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filter and Search controls */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between p-4 bg-surface-container-lowest border border-outline-variant/30 rounded-xl">
        <div className="relative w-full md:max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-on-surface-variant" />
          <input
            type="text"
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            placeholder="ค้นหาตามชื่อ รหัสนักศึกษา หรืออีเมล..."
            className="w-full bg-surface-container border-none rounded-lg py-2 pl-9 pr-4 text-xs text-on-surface focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none transition-all"
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto items-center justify-end">
          <span className="text-xs font-bold text-on-surface-variant hidden md:inline">จัดคัดกรอง:</span>
          <select
            value={selectedClassId}
            onChange={(e) => setSelectedClassId(e.target.value)}
            className="bg-surface-container border-none rounded-lg py-2 px-3 text-xs text-on-surface font-semibold focus:outline-none cursor-pointer"
          >
            <option value="all">แสดงทุกชั้นเรียนทั้งหมด</option>
            {classes.map((cls) => (
              <option key={cls.id} value={cls.id}>
                [{cls.code}] {cls.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid List of Students */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStudents.length === 0 ? (
          <div className="col-span-full text-center py-12 text-on-surface-variant text-sm">
            ไม่พบข้อมูลนักศึกษาตรงตามเงื่อนไขค้นหา
          </div>
        ) : (
          filteredStudents.map((std) => {
            const cls = classes.find((c) => c.id === std.classId);
            const isAdjusting = adjustingStudentId === std.id;

            return (
              <div
                key={std.id}
                className="relative rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                {/* Level Badge floating */}
                <div className="absolute top-4 right-4 flex items-center gap-1 bg-amber-500/10 text-amber-700 px-2.5 py-1 rounded-full text-[10px] font-bold">
                  <Award className="h-3.5 w-3.5 text-amber-600 animate-pulse" />
                  <span>Level {std.level}</span>
                </div>

                {/* Profile Header */}
                <div className="flex items-start gap-3.5">
                  <div className="flex-shrink-0 h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-extrabold border border-primary/20">
                    {std.avatarText}
                  </div>
                  <div className="space-y-0.5">
                    <h3 className="font-bold text-sm text-on-background">{std.name}</h3>
                    <p className="text-xs text-on-surface-variant font-medium">ID: {std.studentId}</p>
                    {cls && (
                      <span className="inline-block text-[9px] font-extrabold uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-700 mt-1">
                        {cls.code}
                      </span>
                    )}
                  </div>
                </div>

                {/* Email details */}
                <div className="text-xs text-on-surface-variant font-medium flex items-center gap-1.5 mt-3 pt-3 border-t border-slate-100">
                  <Mail className="h-3.5 w-3.5" />
                  <span className="truncate">{std.email}</span>
                </div>

                {/* Coins details */}
                <div className="flex items-center justify-between mt-4 p-3 bg-surface-container-low/40 rounded-xl">
                  <span className="text-xs font-bold text-on-surface-variant">เหรียญสะสมปัจจุบัน:</span>
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="h-4 w-4 text-gold animate-bounce" />
                    <span className="text-base font-extrabold text-amber-700">{std.coins} Coins</span>
                  </div>
                </div>

                {/* Dynamic Quick Adjust Overlay inside Card */}
                {isAdjusting ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-4 p-3.5 bg-surface-container-low rounded-xl space-y-3 border border-primary/20"
                  >
                    <div className="flex justify-between items-center border-b border-outline-variant/20 pb-1.5">
                      <span className="text-xs font-bold text-on-background">ปรับเหรียญแบบเร็ว</span>
                      <button
                        onClick={() => setAdjustingStudentId(null)}
                        className="text-xs text-on-surface-variant hover:text-error cursor-pointer"
                      >
                        ปิด
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold text-on-surface-variant mb-1">จำนวน</label>
                        <input
                          type="number"
                          value={adjustAmount}
                          onChange={(e) => setAdjustAmount(Number(e.target.value))}
                          className="w-full bg-white border-none text-xs p-1.5 rounded text-center font-bold text-on-surface focus:ring-1 focus:ring-primary"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-on-surface-variant mb-1">เหตุผล</label>
                        <input
                          type="text"
                          value={adjustReason}
                          onChange={(e) => setAdjustReason(e.target.value)}
                          className="w-full bg-white border-none text-xs p-1.5 rounded text-on-surface focus:ring-1 focus:ring-primary"
                        />
                      </div>
                    </div>

                    <div className="flex gap-2 pt-1">
                      <button
                        onClick={() => handleQuickAdjustCoins(std.id, false)}
                        className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-[10px] font-bold flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <ArrowUpRight className="h-3 w-3" />
                        มอบ Coin
                      </button>
                      <button
                        onClick={() => handleQuickAdjustCoins(std.id, true)}
                        className="flex-1 py-1.5 bg-error hover:bg-red-700 text-white rounded text-[10px] font-bold flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <ArrowDownRight className="h-3 w-3" />
                        หัก Coin
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <div className="flex items-center justify-between gap-2.5 mt-4 pt-3 border-t border-slate-100">
                    <button
                      onClick={() => setAdjustingStudentId(std.id)}
                      className="flex-1 py-2 bg-primary/5 hover:bg-primary/10 text-primary rounded-lg text-xs font-bold transition-all cursor-pointer"
                    >
                      ปรับเหรียญแบบเร็ว
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`ต้องการลบข้อมูลของ ${std.name} หรือไม่?`)) {
                          deleteStudent(std.id);
                        }
                      }}
                      className="p-2 border border-outline-variant/30 text-on-surface-variant hover:text-error hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                      title="ลบนักศึกษา"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
