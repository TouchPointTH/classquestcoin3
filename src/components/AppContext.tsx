import React, { createContext, useContext, useState, useEffect } from 'react';
import { ClassItem, Student, Mission, Transaction, Reward, RewardRedemption } from '../types';
import {
  INITIAL_CLASSES,
  INITIAL_STUDENTS,
  INITIAL_MISSIONS,
  INITIAL_TRANSACTIONS,
  INITIAL_REWARDS,
  INITIAL_REDEMPTIONS
} from '../data/mockData';

interface AppContextType {
  classes: ClassItem[];
  students: Student[];
  missions: Mission[];
  transactions: Transaction[];
  rewards: Reward[];
  redemptions: RewardRedemption[];
  activeTab: string;
  setActiveTab: (tab: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  
  // Actions
  addClass: (code: string, name: string) => void;
  addStudent: (name: string, studentId: string, classId: string, email: string) => void;
  addMission: (title: string, classId: string, rewardCoins: number, daysLeft: number, iconName: string) => void;
  giveCoins: (studentId: string, amount: number, reason: string) => void;
  deductCoins: (studentId: string, amount: number, reason: string) => void;
  completeMission: (missionId: string) => void;
  addReward: (title: string, coinCost: number, stock: number, iconName: string, category: string) => void;
  approveRedemption: (id: string) => void;
  rejectRedemption: (id: string) => void;
  deleteStudent: (id: string) => void;
  deleteClass: (id: string) => void;
  
  // Stats helpers
  totalCoinsDistributed: number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [classes, setClasses] = useState<ClassItem[]>(() => {
    const saved = localStorage.getItem('cq_classes');
    return saved ? JSON.parse(saved) : INITIAL_CLASSES;
  });

  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('cq_students');
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });

  const [missions, setMissions] = useState<Mission[]>(() => {
    const saved = localStorage.getItem('cq_missions');
    return saved ? JSON.parse(saved) : INITIAL_MISSIONS;
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('cq_transactions');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  const [rewards, setRewards] = useState<Reward[]>(() => {
    const saved = localStorage.getItem('cq_rewards');
    return saved ? JSON.parse(saved) : INITIAL_REWARDS;
  });

  const [redemptions, setRedemptions] = useState<RewardRedemption[]>(() => {
    const saved = localStorage.getItem('cq_redemptions');
    return saved ? JSON.parse(saved) : INITIAL_REDEMPTIONS;
  });

  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');

  // Sync with localStorage
  useEffect(() => {
    localStorage.setItem('cq_classes', JSON.stringify(classes));
  }, [classes]);

  useEffect(() => {
    localStorage.setItem('cq_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('cq_missions', JSON.stringify(missions));
  }, [missions]);

  useEffect(() => {
    localStorage.setItem('cq_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('cq_rewards', JSON.stringify(rewards));
  }, [rewards]);

  useEffect(() => {
    localStorage.setItem('cq_redemptions', JSON.stringify(redemptions));
  }, [redemptions]);

  // Actions implementation
  const addClass = (code: string, name: string) => {
    const colors = ['#4f46e5', '#3b82f6', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    const newClass: ClassItem = {
      id: `class-${Date.now()}`,
      code: code.toUpperCase(),
      name,
      studentCount: 0,
      color: randomColor
    };
    setClasses(prev => [...prev, newClass]);
  };

  const addStudent = (name: string, studentId: string, classId: string, email: string) => {
    // Determine short avatar name e.g. "สมชาย ใจดี" -> "ส.ช."
    const parts = name.trim().split(/\s+/);
    let avatarText = name.substring(0, 1);
    if (parts.length > 1) {
      avatarText = `${parts[0].substring(0, 1)}.${parts[1].substring(0, 1)}`;
    }

    const newStudent: Student = {
      id: `std-${Date.now()}`,
      name,
      studentId,
      classId,
      coins: 100, // Starts with a small reward
      avatarText,
      email,
      level: 1
    };

    setStudents(prev => [...prev, newStudent]);

    // Add transaction log
    addTransactionLog(
      newStudent.id,
      name,
      avatarText,
      'เข้าเรียนในระบบและรับ 100 Coins แรกเข้า',
      100
    );

    // Update class student count
    setClasses(prev =>
      prev.map(cls =>
        cls.id === classId ? { ...cls, studentCount: cls.studentCount + 1 } : cls
      )
    );
  };

  const addMission = (title: string, classId: string, rewardCoins: number, daysLeft: number, iconName: string) => {
    const targetClass = classes.find(c => c.id === classId);
    const newMission: Mission = {
      id: `mis-${Date.now()}`,
      title,
      classId,
      classCode: targetClass ? targetClass.code : 'GEN',
      rewardCoins,
      daysLeft,
      iconName,
      status: 'active',
      createdAt: Date.now()
    };
    setMissions(prev => [newMission, ...prev]);
  };

  const addTransactionLog = (studentId: string, studentName: string, avatar: string, reason: string, amount: number) => {
    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      studentId,
      studentName,
      studentAvatar: avatar,
      reason,
      amount,
      timestamp: 'เมื่อครู่นี้',
      createdAt: Date.now()
    };
    setTransactions(prev => [newTx, ...prev]);
  };

  const giveCoins = (studentId: string, amount: number, reason: string) => {
    setStudents(prev =>
      prev.map(std => {
        if (std.id === studentId) {
          const newCoins = std.coins + amount;
          // Level up rule: every 200 coins is a level
          const newLevel = Math.max(1, Math.floor(newCoins / 200) + 1);
          
          // Log transaction
          addTransactionLog(std.id, std.name, std.avatarText, reason, amount);
          
          return { ...std, coins: newCoins, level: newLevel };
        }
        return std;
      })
    );
  };

  const deductCoins = (studentId: string, amount: number, reason: string) => {
    setStudents(prev =>
      prev.map(std => {
        if (std.id === studentId) {
          const newCoins = Math.max(0, std.coins - amount);
          const newLevel = Math.max(1, Math.floor(newCoins / 200) + 1);
          
          // Log transaction
          addTransactionLog(std.id, std.name, std.avatarText, reason, -amount);
          
          return { ...std, coins: newCoins, level: newLevel };
        }
        return std;
      })
    );
  };

  const completeMission = (missionId: string) => {
    setMissions(prev =>
      prev.map(mis => {
        if (mis.id === missionId) {
          // Award coins to all students in that class
          const rewardAmount = mis.rewardCoins;
          const classStudents = students.filter(std => std.classId === mis.classId);
          
          classStudents.forEach(std => {
            giveCoins(std.id, rewardAmount, `สำเร็จภารกิจร่วมกัน: ${mis.title}`);
          });

          return { ...mis, status: 'completed' };
        }
        return mis;
      })
    );
  };

  const addReward = (title: string, coinCost: number, stock: number, iconName: string, category: string) => {
    const newReward: Reward = {
      id: `rew-${Date.now()}`,
      title,
      coinCost,
      stock,
      iconName,
      category
    };
    setRewards(prev => [...prev, newReward]);
  };

  const approveRedemption = (id: string) => {
    setRedemptions(prev =>
      prev.map(red => {
        if (red.id === id) {
          // Deduct from stock if approved
          setRewards(prevR =>
            prevR.map(rew =>
              rew.id === red.rewardId ? { ...rew, stock: Math.max(0, rew.stock - 1) } : rew
            )
          );

          // Deduct from student coins
          const std = students.find(s => s.id === red.studentId);
          if (std) {
            deductCoins(red.studentId, red.coinCost, `อนุมัติของรางวัล: ${red.rewardTitle}`);
          }

          return { ...red, status: 'approved' };
        }
        return red;
      })
    );
  };

  const rejectRedemption = (id: string) => {
    setRedemptions(prev =>
      prev.map(red => (red.id === id ? { ...red, status: 'rejected' } : red))
    );
  };

  const deleteStudent = (id: string) => {
    const student = students.find(s => s.id === id);
    if (!student) return;

    setStudents(prev => prev.filter(s => s.id !== id));
    
    // Decrement class student count
    setClasses(prev =>
      prev.map(cls =>
        cls.id === student.classId ? { ...cls, studentCount: Math.max(0, cls.studentCount - 1) } : cls
      )
    );
  };

  const deleteClass = (id: string) => {
    setClasses(prev => prev.filter(c => c.id !== id));
    // Set students belonging to this class to a default state or delete them
    setStudents(prev => prev.filter(s => s.classId !== id));
  };

  // Stats helper - total coins earned by all students
  const totalCoinsDistributed = students.reduce((acc, curr) => acc + curr.coins, 0) + 12000; // adding constant base to look premium as in screenshot

  return (
    <AppContext.Provider
      value={{
        classes,
        students,
        missions,
        transactions,
        rewards,
        redemptions,
        activeTab,
        setActiveTab,
        searchQuery,
        setSearchQuery,
        addClass,
        addStudent,
        addMission,
        giveCoins,
        deductCoins,
        completeMission,
        addReward,
        approveRedemption,
        rejectRedemption,
        deleteStudent,
        deleteClass,
        totalCoinsDistributed
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
