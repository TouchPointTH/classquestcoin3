import React, { useState } from 'react';
import { useApp } from './AppContext';
import { History, Search, ArrowUpRight, ArrowDownRight, RefreshCw } from 'lucide-react';

export const AuditLogPanel: React.FC = () => {
  const { transactions } = useApp();
  const [filterQuery, setFilterQuery] = useState('');

  const filteredTransactions = transactions.filter((tx) => {
    return (
      tx.studentName.toLowerCase().includes(filterQuery.toLowerCase()) ||
      tx.reason.toLowerCase().includes(filterQuery.toLowerCase())
    );
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-on-background font-sans">
            บันทึกการทำธุรกรรมย้อนหลัง (Audit Log)
          </h2>
          <p className="text-sm text-on-surface-variant font-medium mt-1">
            เก็บบันทึกประวัติการแจกและหักเหรียญในห้องเรียนเพื่อความโปร่งใส ตรวจสอบได้ทุกวินาที
          </p>
        </div>

        {/* Clear search/Refresh */}
        <button
          onClick={() => setFilterQuery('')}
          className="inline-flex items-center gap-1.5 border border-outline-variant text-xs font-bold px-3 py-2 rounded-lg hover:bg-surface-container-low transition-colors cursor-pointer text-on-surface-variant"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          <span>รีเซ็ตประวัติ</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="relative w-full max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-on-surface-variant" />
        <input
          type="text"
          value={filterQuery}
          onChange={(e) => setFilterQuery(e.target.value)}
          placeholder="ค้นหาชื่อผู้ได้รับ, กิจกรรม, หรือเหตุผลแจกเหรียญ..."
          className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-lg py-2.5 pl-9 pr-4 text-xs text-on-surface focus:ring-2 focus:ring-primary focus:outline-none transition-all"
        />
      </div>

      {/* Audit Table */}
      <div className="rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-5 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant/30 text-xs text-on-surface-variant font-bold">
                <th className="py-3 px-3">วันเวลาทำรายการ</th>
                <th className="py-3 px-3">นักศึกษา</th>
                <th className="py-3 px-3">หัวข้อ / รายละเอียดกิจกรรม</th>
                <th className="py-3 px-3 text-right">จำนวน Coin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center py-10 text-on-surface-variant text-xs">
                    ไม่พบข้อมูลธุรกรรมบันทึกระบบย้อนหลัง
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-surface-container-low/30 transition-colors text-xs">
                    <td className="py-4 px-3 font-semibold text-slate-400">
                      {tx.timestamp}
                    </td>
                    <td className="py-4 px-3 font-bold text-on-background">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 border text-[10px]">
                          {tx.studentAvatar}
                        </div>
                        <span>{tx.studentName}</span>
                      </div>
                    </td>
                    <td className="py-4 px-3 text-on-surface-variant font-medium">
                      {tx.reason}
                    </td>
                    <td className="py-4 px-3 text-right">
                      <span
                        className={`inline-flex items-center gap-0.5 font-bold ${
                          tx.amount > 0 ? 'text-emerald-600' : 'text-error'
                        }`}
                      >
                        {tx.amount > 0 ? (
                          <>
                            <ArrowUpRight className="h-4 w-4" />
                            <span>+{tx.amount} Coins</span>
                          </>
                        ) : (
                          <>
                            <ArrowDownRight className="h-4 w-4" />
                            <span>{tx.amount} Coins</span>
                          </>
                        )}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
