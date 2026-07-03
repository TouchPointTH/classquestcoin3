export interface ClassItem {
  id: string;
  code: string;
  name: string;
  studentCount: number;
  color: string;
}

export interface Student {
  id: string;
  name: string;
  studentId: string;
  classId: string;
  coins: number;
  avatarText: string;
  email: string;
  status?: 'normal' | 'absent' | 'low_score';
  absentCount?: number;
  scorePercent?: number;
  level: number;
}

export interface Mission {
  id: string;
  title: string;
  classId: string;
  classCode: string;
  rewardCoins: number;
  daysLeft: number;
  iconName: string;
  status: 'active' | 'completed';
  createdAt: number;
}

export interface Transaction {
  id: string;
  studentId: string;
  studentName: string;
  studentAvatar: string;
  reason: string;
  amount: number; // Positive for earning, Negative for spending/deducting
  timestamp: string; // Human-readable string or formatted date
  createdAt: number;
}

export interface Reward {
  id: string;
  title: string;
  coinCost: number;
  stock: number;
  iconName: string;
  category: string;
}

export interface RewardRedemption {
  id: string;
  studentId: string;
  studentName: string;
  rewardId: string;
  rewardTitle: string;
  coinCost: number;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: number;
}
