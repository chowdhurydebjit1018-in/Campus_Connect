import { User, Task, LeaderboardEntry, Badge, Submission } from '../types';

export const currentUser: User = {
  id: 'u1',
  name: 'Alex Rivera',
  email: 'alex@campusconnect.ai',
  avatar: '',
  college: 'MIT',
  skills: ['React', 'Python', 'Node.js', 'TypeScript'],
  githubUsername: 'alexrivera',
  points: 2450,
  rank: 3,
  streak: 12,
  tasksCompleted: 28,
  badges: [
    { id: 'b1', name: 'Top Performer', icon: '🏆', description: 'Top 10% of ambassadors', color: 'from-yellow-400 to-orange-500', earnedAt: '2025-01-15' },
    { id: 'b2', name: 'Consistency King', icon: '🔥', description: '30-day streak', color: 'from-red-400 to-pink-500', earnedAt: '2025-02-01' },
    { id: 'b3', name: 'Viral Creator', icon: '🚀', description: 'Post with 1000+ views', color: 'from-purple-400 to-indigo-500', earnedAt: '2025-01-20' },
    { id: 'b4', name: 'Code Warrior', icon: '⚔️', description: 'Completed 5 GitHub tasks', color: 'from-cyan-400 to-blue-500', earnedAt: '2025-02-10' },
    { id: 'b5', name: 'Early Bird', icon: '🐦', description: 'Joined in first week', color: 'from-emerald-400 to-green-500', earnedAt: '2024-12-01' },
  ],
  role: 'ambassador',
  joinedAt: '2024-12-01',
};

export const adminUser: User = {
  id: 'a1',
  name: 'Sarah Chen',
  email: 'admin@campusconnect.ai',
  avatar: '',
  college: 'Stanford University',
  skills: ['Leadership', 'Marketing', 'Strategy'],
  githubUsername: '',
  points: 0,
  rank: 0,
  streak: 0,
  tasksCompleted: 0,
  badges: [],
  role: 'admin',
  joinedAt: '2024-11-01',
  organization: 'CampusConnect Inc.',
};

export const allBadges: Badge[] = [
  { id: 'b1', name: 'Top Performer', icon: '🏆', description: 'Top 10% of ambassadors', color: 'from-yellow-400 to-orange-500' },
  { id: 'b2', name: 'Consistency King', icon: '🔥', description: '30-day streak', color: 'from-red-400 to-pink-500' },
  { id: 'b3', name: 'Viral Creator', icon: '🚀', description: 'Post with 1000+ views', color: 'from-purple-400 to-indigo-500' },
  { id: 'b4', name: 'Code Warrior', icon: '⚔️', description: 'Completed 5 GitHub tasks', color: 'from-cyan-400 to-blue-500' },
  { id: 'b5', name: 'Early Bird', icon: '🐦', description: 'Joined in first week', color: 'from-emerald-400 to-green-500' },
  { id: 'b6', name: 'Networker', icon: '🤝', description: 'Referred 10+ ambassadors', color: 'from-amber-400 to-yellow-500' },
  { id: 'b7', name: 'Content Master', icon: '✍️', description: 'Created 20+ content pieces', color: 'from-pink-400 to-rose-500' },
  { id: 'b8', name: 'GitHub Star', icon: '⭐', description: 'GitHub score above 80', color: 'from-violet-400 to-purple-500' },
];

export const initialTasks: Task[] = [
  {
    id: 't1', title: 'Share CampusConnect on Twitter',
    description: 'Create a tweet about CampusConnect AI and share it with your network. Include #CampusConnectAI and tag our official account.',
    type: 'social', points: 50, deadline: '2025-02-28', difficulty: 'easy', verificationType: 'auto', status: 'active',
    createdBy: 'a1', creatorName: 'Sarah Chen', creatorOrg: 'CampusConnect Inc.',
  },
  {
    id: 't2', title: 'Refer 5 New Ambassadors',
    description: 'Invite 5 new students to join the CampusConnect Ambassador program using your unique referral link.',
    type: 'referral', points: 200, deadline: '2025-03-15', difficulty: 'medium', verificationType: 'auto', status: 'active',
    createdBy: 'a1', creatorName: 'Sarah Chen', creatorOrg: 'CampusConnect Inc.',
  },
  {
    id: 't3', title: 'Write a Blog Post About Open Source',
    description: 'Write a detailed blog post (500+ words) about your experience with open source development. Publish on Medium, Dev.to, or personal blog.',
    type: 'content', points: 150, deadline: '2025-03-01', difficulty: 'medium', verificationType: 'manual', status: 'active',
    createdBy: 'a1', creatorName: 'Sarah Chen', creatorOrg: 'CampusConnect Inc.',
  },
  {
    id: 't4', title: 'Improve Your GitHub Profile README',
    description: 'Add a comprehensive README to your GitHub profile with your skills, projects, and contact info. Use our GitHub Analyzer to check your score before and after.',
    type: 'github', points: 100, deadline: '2025-02-25', difficulty: 'easy', verificationType: 'manual', status: 'active',
    createdBy: 'a1', creatorName: 'Sarah Chen', creatorOrg: 'CampusConnect Inc.',
  },
  {
    id: 't5', title: 'Create a Portfolio Website',
    description: 'Build a personal portfolio website showcasing your projects, skills, and achievements. Deploy it on Vercel, Netlify, or GitHub Pages.',
    type: 'github', points: 250, deadline: '2025-03-20', difficulty: 'hard', verificationType: 'manual', status: 'active',
    createdBy: 'a1', creatorName: 'Sarah Chen', creatorOrg: 'CampusConnect Inc.',
  },
  {
    id: 't6', title: 'Get 5 Stars on a GitHub Repo',
    description: 'Create an open-source project or improve an existing one to earn at least 5 stars. Document the project well with README, contributing guidelines, and license.',
    type: 'github', points: 300, deadline: '2025-04-01', difficulty: 'hard', verificationType: 'auto', status: 'active',
    createdBy: 'a1', creatorName: 'Sarah Chen', creatorOrg: 'CampusConnect Inc.',
  },
  {
    id: 't7', title: 'LinkedIn Post About Tech Trends',
    description: 'Write a LinkedIn post about emerging tech trends in 2025. Tag CampusConnect and use #TechTrends2025.',
    type: 'social', points: 75, deadline: '2025-02-20', difficulty: 'easy', verificationType: 'manual', status: 'active',
    createdBy: 'a1', creatorName: 'Sarah Chen', creatorOrg: 'CampusConnect Inc.',
  },
  {
    id: 't8', title: 'Create a Tutorial Video',
    description: 'Record a 5-10 minute tutorial video on any programming topic. Upload to YouTube and share the link.',
    type: 'content', points: 200, deadline: '2025-03-10', difficulty: 'hard', verificationType: 'manual', status: 'active',
    createdBy: 'a1', creatorName: 'Sarah Chen', creatorOrg: 'CampusConnect Inc.',
  },
  {
    id: 't9', title: 'Daily Check-in Streak',
    description: 'Log in to CampusConnect AI every day for 7 consecutive days and complete at least one micro-task.',
    type: 'social', points: 30, deadline: '2025-02-28', difficulty: 'easy', verificationType: 'auto', status: 'active',
    createdBy: 'a1', creatorName: 'Sarah Chen', creatorOrg: 'CampusConnect Inc.',
  },
  {
    id: 't10', title: 'Archive Unused GitHub Repos',
    description: 'Clean up your GitHub by archiving or deleting repos that are no longer maintained. Aim for a cleaner profile.',
    type: 'github', points: 60, deadline: '2025-03-05', difficulty: 'easy', verificationType: 'manual', status: 'active',
    createdBy: 'a1', creatorName: 'Sarah Chen', creatorOrg: 'CampusConnect Inc.',
  },
];

export const initialSubmissions: Submission[] = [
  { id: 's1', taskId: 't1', userId: 'u1', userName: 'Alex Rivera', userCollege: 'MIT', proofType: 'link', proofUrl: 'https://twitter.com/alex/status/123', notes: 'Shared on Twitter!', status: 'approved', submittedAt: '2025-01-15', points: 50, taskTitle: 'Share CampusConnect on Twitter', taskType: 'social' },
  { id: 's2', taskId: 't4', userId: 'u1', userName: 'Alex Rivera', userCollege: 'MIT', proofType: 'link', proofUrl: 'https://github.com/alexrivera', notes: 'Updated my README', status: 'approved', submittedAt: '2025-01-20', points: 100, taskTitle: 'Improve Your GitHub Profile README', taskType: 'github' },
  { id: 's3', taskId: 't7', userId: 'u1', userName: 'Alex Rivera', userCollege: 'MIT', proofType: 'link', proofUrl: 'https://linkedin.com/posts/alex_123', notes: 'Posted about AI trends', status: 'pending', submittedAt: '2025-02-10', points: 75, taskTitle: 'LinkedIn Post About Tech Trends', taskType: 'social' },
  // Submissions from other ambassadors (for admin to review)
  { id: 's4', taskId: 't1', userId: 'u2', userName: 'Priya Sharma', userCollege: 'IIT Delhi', proofType: 'link', proofUrl: 'https://twitter.com/priya/status/456', notes: 'Tweeted about the platform!', status: 'pending', submittedAt: '2025-02-12', points: 50, taskTitle: 'Share CampusConnect on Twitter', taskType: 'social' },
  { id: 's5', taskId: 't3', userId: 'u3', userName: 'Marcus Johnson', userCollege: 'Georgia Tech', proofType: 'link', proofUrl: 'https://dev.to/marcus/open-source-journey', notes: 'Published my blog on Dev.to', status: 'pending', submittedAt: '2025-02-11', points: 150, taskTitle: 'Write a Blog Post About Open Source', taskType: 'content' },
  { id: 's6', taskId: 't4', userId: 'u5', userName: 'Emma Wilson', userCollege: 'Oxford', proofType: 'link', proofUrl: 'https://github.com/emmawilson', notes: 'Revamped my profile README completely', status: 'pending', submittedAt: '2025-02-09', points: 100, taskTitle: 'Improve Your GitHub Profile README', taskType: 'github' },
  { id: 's7', taskId: 't2', userId: 'u4', userName: 'Yuki Tanaka', userCollege: 'Tokyo University', proofType: 'link', proofUrl: 'https://docs.google.com/spreadsheets/d/referrals', notes: 'Referred 5 friends from my CS class', status: 'pending', submittedAt: '2025-02-13', points: 200, taskTitle: 'Refer 5 New Ambassadors', taskType: 'referral' },
  { id: 's8', taskId: 't7', userId: 'u6', userName: 'Carlos Mendez', userCollege: 'UNAM Mexico', proofType: 'link', proofUrl: 'https://linkedin.com/posts/carlos_tech', notes: 'Posted about AI trends in Latin America', status: 'approved', submittedAt: '2025-02-08', points: 75, taskTitle: 'LinkedIn Post About Tech Trends', taskType: 'social' },
  { id: 's9', taskId: 't8', userId: 'u9', userName: 'Mei Lin Chen', userCollege: 'Tsinghua University', proofType: 'link', proofUrl: 'https://youtube.com/watch?v=tutorial123', notes: 'Created a React hooks tutorial', status: 'pending', submittedAt: '2025-02-14', points: 200, taskTitle: 'Create a Tutorial Video', taskType: 'content' },
];

export const leaderboard: LeaderboardEntry[] = [
  { rank: 1, userId: 'u2', name: 'Priya Sharma', avatar: '', points: 3200, streak: 25, badges: 7, college: 'IIT Delhi', change: 'same' },
  { rank: 2, userId: 'u3', name: 'Marcus Johnson', avatar: '', points: 2890, streak: 18, badges: 6, college: 'Georgia Tech', change: 'up' },
  { rank: 3, userId: 'u1', name: 'Alex Rivera', avatar: '', points: 2450, streak: 12, badges: 5, college: 'MIT', change: 'up' },
  { rank: 4, userId: 'u4', name: 'Yuki Tanaka', avatar: '', points: 2100, streak: 15, badges: 5, college: 'Tokyo University', change: 'down' },
  { rank: 5, userId: 'u5', name: 'Emma Wilson', avatar: '', points: 1950, streak: 10, badges: 4, college: 'Oxford', change: 'same' },
  { rank: 6, userId: 'u6', name: 'Carlos Mendez', avatar: '', points: 1800, streak: 8, badges: 4, college: 'UNAM Mexico', change: 'up' },
  { rank: 7, userId: 'u7', name: 'Aisha Mohammed', avatar: '', points: 1650, streak: 14, badges: 3, college: 'Cairo University', change: 'down' },
  { rank: 8, userId: 'u8', name: 'Liam O\'Brien', avatar: '', points: 1500, streak: 6, badges: 3, college: 'Trinity College Dublin', change: 'same' },
  { rank: 9, userId: 'u9', name: 'Mei Lin Chen', avatar: '', points: 1380, streak: 9, badges: 3, college: 'Tsinghua University', change: 'up' },
  { rank: 10, userId: 'u10', name: 'David Kim', avatar: '', points: 1250, streak: 4, badges: 2, college: 'Seoul National University', change: 'down' },
  { rank: 11, userId: 'u11', name: 'Sophie Laurent', avatar: '', points: 1100, streak: 7, badges: 2, college: 'Sorbonne', change: 'up' },
  { rank: 12, userId: 'u12', name: 'Raj Patel', avatar: '', points: 980, streak: 3, badges: 2, college: 'IIT Bombay', change: 'same' },
];

export const weeklyPointsData = [
  { week: 'W1', points: 120 },
  { week: 'W2', points: 250 },
  { week: 'W3', points: 180 },
  { week: 'W4', points: 310 },
  { week: 'W5', points: 420 },
  { week: 'W6', points: 380 },
  { week: 'W7', points: 490 },
  { week: 'W8', points: 550 },
];

export const taskTypeColors: Record<string, string> = {
  referral: 'from-emerald-500 to-green-600',
  social: 'from-blue-500 to-cyan-600',
  content: 'from-purple-500 to-pink-600',
  github: 'from-orange-500 to-red-600',
};

export const taskTypeIcons: Record<string, string> = {
  referral: '🤝',
  social: '📱',
  content: '✍️',
  github: '💻',
};

export const difficultyColors: Record<string, string> = {
  easy: 'text-emerald-400 bg-emerald-400/10',
  medium: 'text-amber-400 bg-amber-400/10',
  hard: 'text-red-400 bg-red-400/10',
};

export const adminStats = {
  totalAmbassadors: 156,
  activeThisWeek: 89,
  tasksCompleted: 1247,
  totalPointsDistributed: 187050,
  engagementRate: 72,
  topColleges: [
    { name: 'MIT', count: 23 },
    { name: 'IIT Delhi', count: 19 },
    { name: 'Stanford', count: 17 },
    { name: 'Georgia Tech', count: 15 },
    { name: 'Oxford', count: 12 },
  ],
  weeklySignups: [
    { week: 'W1', signups: 12 },
    { week: 'W2', signups: 18 },
    { week: 'W3', signups: 25 },
    { week: 'W4', signups: 15 },
    { week: 'W5', signups: 30 },
    { week: 'W6', signups: 22 },
    { week: 'W7', signups: 35 },
    { week: 'W8', signups: 28 },
  ],
  taskCompletionByType: [
    { type: 'Social', completed: 420, total: 500 },
    { type: 'Referral', completed: 180, total: 250 },
    { type: 'Content', completed: 310, total: 400 },
    { type: 'GitHub', completed: 337, total: 450 },
  ],
};
