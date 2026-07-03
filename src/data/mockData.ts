import { ClassItem, Student, Mission, Transaction, Reward, RewardRedemption } from '../types';

export const INITIAL_CLASSES: ClassItem[] = [
  { id: 'class-1', code: 'CS401', name: 'วิชาวิทยาการคอมพิวเตอร์ (Computer Science)', studentCount: 28, color: '#4f46e5' },
  { id: 'class-2', code: 'AI302', name: 'วิชาปัญญาประดิษฐ์ (Artificial Intelligence)', studentCount: 32, color: '#3b82f6' },
  { id: 'class-3', code: 'CS101', name: 'วิชาการเขียนโปรแกรมคอมพิวเตอร์ (Intro Programming)', studentCount: 35, color: '#10b981' },
  { id: 'class-4', code: 'CS202', name: 'วิชาโครงสร้างข้อมูลและอัลกอริทึม (Data Structures)', studentCount: 25, color: '#f59e0b' },
  { id: 'class-5', code: 'SE451', name: 'วิชาวิศวกรรมซอฟต์แวร์ (Software Engineering)', studentCount: 22, color: '#ec4899' }
];

export const INITIAL_STUDENTS: Student[] = [
  { id: 'std-1', name: 'สมชาย ใจดี', studentId: '65010021', classId: 'class-1', coins: 450, avatarText: 'ส.ช.', email: 'somchai.j@university.ac.th', level: 3 },
  { id: 'std-2', name: 'พิมพ์ชนก มีสุข', studentId: '65010045', classId: 'class-1', coins: 620, avatarText: 'พ.ม.', email: 'pimchanok.m@university.ac.th', level: 4 },
  { id: 'std-3', name: 'กวิน วงศ์สว่าง', studentId: '65010012', classId: 'class-2', coins: 180, avatarText: 'ก.ว.', email: 'kawin.w@university.ac.th', level: 1 },
  { id: 'std-4', name: 'จิราพร รักเรียน', studentId: '65010034', classId: 'class-2', coins: 120, avatarText: 'จ.ร.', email: 'jiraporn.r@university.ac.th', status: 'absent', absentCount: 3, level: 1 },
  { id: 'std-5', name: 'วรวิทย์ ศรีสุข', studentId: '65010078', classId: 'class-1', coins: 90, avatarText: 'ว.ศ.', email: 'worawit.s@university.ac.th', status: 'low_score', scorePercent: 48, level: 1 },
  { id: 'std-6', name: 'ณัฐพงษ์ ทองคำ', studentId: '65010005', classId: 'class-3', coins: 350, avatarText: 'ณ.ท.', email: 'nattapong.t@university.ac.th', level: 2 },
  { id: 'std-7', name: 'สุชาดา เลิศวิจิตร', studentId: '65010089', classId: 'class-3', coins: 510, avatarText: 'ส.ล.', email: 'suchada.l@university.ac.th', level: 3 },
  { id: 'std-8', name: 'อภิสิทธิ์ วงศ์ธนา', studentId: '65010112', classId: 'class-4', coins: 280, avatarText: 'อ.ว.', email: 'apisit.w@university.ac.th', level: 2 },
  { id: 'std-9', name: 'ธนพล มณีรัตน์', studentId: '65010143', classId: 'class-4', coins: 410, avatarText: 'ธ.ม.', email: 'thanapol.m@university.ac.th', level: 3 },
  { id: 'std-10', name: 'พัชราภรณ์ แสงงาม', studentId: '65010201', classId: 'class-5', coins: 390, avatarText: 'พ.ส.', email: 'patcharaporn.s@university.ac.th', level: 2 },
  { id: 'std-11', name: 'ปกรณ์ มีแก้ว', studentId: '65010199', classId: 'class-5', coins: 150, avatarText: 'ป.ม.', email: 'pakorn.m@university.ac.th', level: 1 },
  { id: 'std-12', name: 'อรัญญา สมบัติ', studentId: '65010156', classId: 'class-2', coins: 480, avatarText: 'อ.ส.', email: 'aranya.s@university.ac.th', level: 3 }
];

export const INITIAL_MISSIONS: Mission[] = [
  { id: 'mis-1', title: 'นำเสนอโครงงานวิจัยระดับสูง', classId: 'class-1', classCode: 'CS401', rewardCoins: 500, daysLeft: 2, iconName: 'Award', status: 'active', createdAt: Date.now() - 86400000 * 2 },
  { id: 'mis-2', title: 'Hackathon: พัฒนา AI เบื้องต้น', classId: 'class-2', classCode: 'AI302', rewardCoins: 300, daysLeft: 5, iconName: 'Terminal', status: 'active', createdAt: Date.now() - 86400000 * 1 },
  { id: 'mis-3', title: 'การส่งแบบฝึกหัดบทที่ 4 เรื่อง Graph', classId: 'class-4', classCode: 'CS202', rewardCoins: 100, daysLeft: 1, iconName: 'BookOpen', status: 'active', createdAt: Date.now() - 86400000 * 3 },
  { id: 'mis-4', title: 'เขียนรายงานการวิเคราะห์ความต้องการระบบ (SRS)', classId: 'class-5', classCode: 'SE451', rewardCoins: 250, daysLeft: 0, iconName: 'FileText', status: 'completed', createdAt: Date.now() - 86400000 * 7 }
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: 'tx-1', studentId: 'std-1', studentName: 'สมชาย ใจดี', studentAvatar: 'ส.ช.', reason: 'ส่งงานตรงเวลา', amount: 50, timestamp: '10 นาทีที่แล้ว', createdAt: Date.now() - 10 * 60 * 1000 },
  { id: 'tx-2', studentId: 'std-2', studentName: 'พิมพ์ชนก มีสุข', studentAvatar: 'พ.ม.', reason: 'ตอบคำถามในห้องเรียน', amount: 20, timestamp: '1 ชม. ที่แล้ว', createdAt: Date.now() - 60 * 60 * 1000 },
  { id: 'tx-3', studentId: 'std-3', studentName: 'กวิน วงศ์สว่าง', studentAvatar: 'ก.ว.', reason: 'แลกของรางวัล: บัตรลดค่ากาแฟ', amount: -150, timestamp: '3 ชม. ที่แล้ว', createdAt: Date.now() - 3 * 60 * 60 * 1000 },
  { id: 'tx-4', studentId: 'std-7', studentName: 'สุชาดา เลิศวิจิตร', studentAvatar: 'ส.ล.', reason: 'ช่วยสอนเพื่อนเขียนโปรแกรม', amount: 100, timestamp: '1 วันที่แล้ว', createdAt: Date.now() - 24 * 60 * 60 * 1000 },
  { id: 'tx-5', studentId: 'std-9', studentName: 'ธนพล มณีรัตน์', studentAvatar: 'ธ.ม.', reason: 'ส่งการบ้านบทที่ 3 ครบถ้วน', amount: 80, timestamp: '2 วันที่แล้ว', createdAt: Date.now() - 48 * 60 * 60 * 1000 }
];

export const INITIAL_REWARDS: Reward[] = [
  { id: 'rew-1', title: 'บัตรลดค่ากาแฟ Amazon Cafe 50 บาท', coinCost: 150, stock: 15, iconName: 'Coffee', category: 'เครื่องดื่ม' },
  { id: 'rew-2', title: 'ขยายเวลาส่งงาน (Homework Extension) 3 วัน', coinCost: 300, stock: 99, iconName: 'Calendar', category: 'วิชาการ' },
  { id: 'rew-3', title: 'สิทธิ์สอบแก้ตัวพิเศษ (Exam Retake Pass)', coinCost: 800, stock: 5, iconName: 'FilePen', category: 'วิชาการ' },
  { id: 'rew-4', title: 'ตั๋วชมภาพยนตร์ Major Cineplex 1 ใบ', coinCost: 500, stock: 8, iconName: 'Film', category: 'ไลฟ์สไตล์' },
  { id: 'rew-5', title: 'อาหารว่างฟรีที่คณะเทคโนโลยีสารสนเทศ', coinCost: 100, stock: 20, iconName: 'Cookie', category: 'อาหาร' }
];

export const INITIAL_REDEMPTIONS: RewardRedemption[] = [
  { id: 'red-1', studentId: 'std-3', studentName: 'กวิน วงศ์สว่าง', rewardId: 'rew-1', rewardTitle: 'บัตรลดค่ากาแฟ Amazon Cafe 50 บาท', coinCost: 150, status: 'approved', createdAt: Date.now() - 3 * 60 * 60 * 1000 },
  { id: 'red-2', studentId: 'std-5', studentName: 'วรวิทย์ ศรีสุข', rewardId: 'rew-2', rewardTitle: 'ขยายเวลาส่งงาน (Homework Extension) 3 วัน', coinCost: 300, status: 'pending', createdAt: Date.now() - 12 * 60 * 60 * 1000 }
];
