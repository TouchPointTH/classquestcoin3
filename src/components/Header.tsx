import React, { useState } from 'react';
import { useApp } from './AppContext';
import { Search, Bell, HelpCircle, Menu, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  onMenuOpen: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuOpen }) => {
  const { searchQuery, setSearchQuery } = useApp();
  const [showNotifications, setShowNotifications] = useState(false);

  const mockNotifications = [
    { id: 1, text: 'กวิน วงศ์สว่าง ทำการแลกรางวัล: บัตรลดค่ากาแฟ Amazon Cafe 50 บาท', time: '3 ชม. ที่แล้ว' },
    { id: 2, text: 'วรวิทย์ ศรีสุข ยื่นขออนุมัติ: ขยายเวลาส่งงาน (Homework Extension) 3 วัน', time: '12 ชม. ที่แล้ว' },
    { id: 3, text: 'สมชาย ใจดี ส่งโครงงาน CS401 ครบถ้วน!', time: '1 วันที่แล้ว' }
  ];

  return (
    <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-outline-variant bg-surface/80 px-6 backdrop-blur-md md:px-12">
      {/* Mobile Toggle & Search */}
      <div className="flex flex-1 items-center gap-4">
        <button
          onClick={onMenuOpen}
          className="rounded-lg p-2 text-on-surface-variant hover:bg-surface-container md:hidden cursor-pointer"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Global Search Bar */}
        <div className="relative w-full max-w-sm md:max-w-md">
          <Search className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-on-surface-variant" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#f1f5f9] border-none rounded-lg py-2 pl-10 pr-4 text-sm text-on-surface placeholder-on-surface-variant/80 focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:shadow-[0_0_10px_rgba(53,37,205,0.2)] transition-all"
            placeholder="ค้นหานักศึกษา, ชั้นเรียน หรือภารกิจ..."
            type="text"
          />
        </div>
      </div>

      {/* Action Icons */}
      <div className="relative flex items-center gap-2">
        {/* Notification bell */}
        <button
          onClick={() => setShowNotifications(!showNotifications)}
          className="relative rounded-full p-2 text-on-surface-variant hover:bg-surface-container-low hover:text-primary transition-all focus:ring-2 focus:ring-primary/20 cursor-pointer"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute top-1 right-1 flex h-2.5 w-2.5 rounded-full bg-error ring-2 ring-white" />
        </button>

        {/* Notifications Dropdown */}
        <AnimatePresence>
          {showNotifications && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute right-0 top-11 z-50 w-80 rounded-xl border border-outline-variant bg-surface-container-lowest p-4 shadow-lg"
              >
                <div className="flex items-center justify-between border-b border-outline-variant pb-2 mb-2">
                  <h4 className="text-sm font-bold text-on-background">การแจ้งเตือนล่าสุด</h4>
                  <span className="text-[10px] bg-primary/10 text-primary font-bold px-2 py-0.5 rounded-full">3 รายการ</span>
                </div>
                <div className="space-y-3">
                  {mockNotifications.map((notif) => (
                    <div key={notif.id} className="text-xs text-on-surface-variant hover:bg-surface-container-low p-2 rounded-lg transition-colors">
                      <p className="font-medium text-on-background">{notif.text}</p>
                      <span className="text-[10px] text-slate-400 block mt-1">{notif.time}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Help Icon */}
        <button className="rounded-full p-2 text-on-surface-variant hover:bg-surface-container-low hover:text-primary transition-all focus:ring-2 focus:ring-primary/20 cursor-pointer">
          <HelpCircle className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
};
