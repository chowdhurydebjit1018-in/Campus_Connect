export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  college: string;
  skills: string[];
  githubUsername: string;
  points: number;
  rank: number;
  streak: number;
  tasksCompleted: number;
  badges: Badge[];
  role: 'ambassador' | 'admin';
  joinedAt: string;
  organization?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  type: 'referral' | 'social' | 'content' | 'github';
  points: number;
  deadline: string;
  difficulty: 'easy' | 'medium' | 'hard';
  verificationType: 'auto' | 'manual';
  status: 'active' | 'completed' | 'expired';
  createdBy: string;
  creatorName: string;
  creatorOrg: string;
}

export interface Submission {
  id: string;
  taskId: string;
  userId: string;
  userName: string;
  userCollege: string;
  proofType: 'link' | 'screenshot';
  proofUrl: string;
  notes: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
  points?: number;
  taskTitle?: string;
  taskType?: string;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  color: string;
  earnedAt?: string;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  name: string;
  avatar: string;
  points: number;
  streak: number;
  badges: number;
  college: string;
  change: 'up' | 'down' | 'same';
}

export interface GitHubAnalysis {
  username: string;
  displayName: string;
  avatarUrl: string;
  bio: string;
  publicRepos: number;
  followers: number;
  score: number;
  repoQuality: number;
  activity: number;
  readability: number;
  popularity: number;
  consistency: number;
  insights: string[];
  suggestions: string[];
  repoAnalysis: RepoAnalysis[];
  recruiterReady: number;
  aiSummary: string;
  aiTitle: string;
  aiEmoji: string;
  topActions: { action: string; impact: string; difficulty: 'easy' | 'medium' | 'hard' }[];
  beforeAfter: { area: string; current: string; improved: string; boost: number }[];
  weeklyPotential: number;
}

export interface RepoAnalysis {
  name: string;
  url: string;
  language: string | null;
  stars: number;
  forks: number;
  score: number;
  hasDescription: boolean;
  lastUpdated: string;
}
