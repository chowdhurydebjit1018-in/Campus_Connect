import { Link } from 'react-router-dom';
import {
  Flame,
  Trophy,
  ListTodo,
  Zap,
  ArrowRight,
  Clock,
  ChevronRight,
  TrendingUp,
  Award,
  Building2,
  UserCircle,
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { currentUser, leaderboard, weeklyPointsData } from '../data/mockData';

const statsCards = [
  { label: 'Total Points', value: currentUser.points.toLocaleString(), icon: Zap, color: 'from-violet-500 to-purple-600', change: '+120 this week' },
  { label: 'Rank', value: `#${currentUser.rank}`, icon: Trophy, color: 'from-amber-500 to-orange-600', change: '↑2 positions' },
  { label: 'Tasks Done', value: currentUser.tasksCompleted.toString(), icon: ListTodo, color: 'from-emerald-500 to-green-600', change: '+3 this week' },
  { label: 'Day Streak', value: currentUser.streak.toString(), icon: Flame, color: 'from-red-500 to-pink-600', change: '🔥 Keep going!' },
];

const maxWeeklyPoints = Math.max(...weeklyPointsData.map(d => d.points));

export default function DashboardPage() {
  const { getTasksForAmbassador } = useData();
  const activeTasks = getTasksForAmbassador().slice(0, 4);

  return (
    <div className="flex-1 min-h-screen bg-surface-950">
      <div className="p-6 lg:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-1">
            Welcome back, {currentUser.name.split(' ')[0]}! 👋
          </h1>
          <p className="text-slate-400">Here's your performance overview for this week.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {statsCards.map((card) => (
            <div key={card.label} className="p-5 rounded-2xl glass group hover:bg-white/[0.08] hover:scale-105 transition-all duration-300 cursor-default">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <card.icon className="w-5 h-5 text-white" />
                </div>
                <TrendingUp className="w-4 h-4 text-emerald-400" />
              </div>
              <p className="text-2xl font-bold text-white">{card.value}</p>
              <p className="text-xs text-slate-500 mt-1">{card.label}</p>
              <p className="text-xs text-emerald-400 mt-2">{card.change}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Weekly Progress */}
            <div className="p-6 rounded-2xl glass">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-white">Weekly Progress</h2>
                <span className="text-sm text-slate-400">Last 8 weeks</span>
              </div>
              <div className="flex items-end gap-3 h-40">
                {weeklyPointsData.map((d, i) => (
                  <div key={d.week} className="flex-1 flex flex-col items-center gap-2">
                    <span className="text-xs text-slate-400 font-medium">{d.points}</span>
                    <div
                      className="w-full rounded-t-lg bg-gradient-to-t from-violet-600 to-cyan-500 transition-all duration-500 hover:from-violet-500 hover:to-cyan-400"
                      style={{
                        height: `${(d.points / maxWeeklyPoints) * 120}px`,
                        opacity: 0.7 + (i / weeklyPointsData.length) * 0.3,
                      }}
                    />
                    <span className="text-xs text-slate-500">{d.week}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Active Tasks */}
            <div className="p-6 rounded-2xl glass">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-white">Active Tasks</h2>
                <Link
                  to="/tasks"
                  className="flex items-center gap-1 text-sm text-violet-400 hover:text-violet-300 transition-colors"
                >
                  View All <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="space-y-3">
                {activeTasks.map((task) => (
                  <Link
                    key={task.id}
                    to="/tasks"
                    className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/[0.08] transition-all duration-200 group"
                  >
                    <div className={`w-2 h-2 rounded-full ${
                      task.difficulty === 'easy' ? 'bg-emerald-400' :
                      task.difficulty === 'medium' ? 'bg-amber-400' : 'bg-red-400'
                    }`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate group-hover:text-violet-300 transition-colors">
                        {task.title}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-slate-500 capitalize">{task.type}</span>
                        <span className="text-xs text-slate-600">•</span>
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {task.deadline}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 mt-1">
                        <UserCircle className="w-3 h-3 text-slate-500" />
                        <span className="text-[11px] text-slate-500">{task.creatorName}</span>
                        <span className="text-slate-700 text-[10px]">•</span>
                        <Building2 className="w-3 h-3 text-slate-600" />
                        <span className="text-[11px] text-slate-600">{task.creatorOrg}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-violet-400">+{task.points}</span>
                      <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-violet-400 transition-colors" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* GitHub Score Card */}
            <Link
              to="/analyzer"
              className="block p-6 rounded-2xl bg-gradient-to-br from-violet-600/20 to-cyan-600/20 border border-violet-500/20 hover:border-violet-500/40 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <Award className="w-5 h-5 text-cyan-400" />
                <h3 className="text-sm font-bold text-white">GitHub Score</h3>
              </div>
              <p className="text-3xl font-bold text-white mb-1">78<span className="text-lg text-slate-400">/100</span></p>
              <p className="text-sm text-cyan-400 mb-4">78% Recruiter Ready</p>
              <div className="w-full h-2 rounded-full bg-white/10">
                <div className="h-2 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" style={{ width: '78%' }} />
              </div>
              <p className="text-xs text-slate-500 mt-3">Click to analyze your GitHub →</p>
            </Link>

            {/* Leaderboard Preview */}
            <div className="p-6 rounded-2xl glass">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-amber-400" />
                  Leaderboard
                </h3>
                <Link
                  to="/leaderboard"
                  className="text-xs text-violet-400 hover:text-violet-300 transition-colors"
                >
                  View All
                </Link>
              </div>
              <div className="space-y-2">
                {leaderboard.slice(0, 5).map((entry) => (
                  <div
                    key={entry.userId}
                    className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
                      entry.userId === currentUser.id
                        ? 'bg-violet-500/15 border border-violet-500/20'
                        : 'hover:bg-white/5'
                    }`}
                  >
                    <span className={`text-sm font-bold w-6 text-center ${
                      entry.rank === 1 ? 'text-amber-400' :
                      entry.rank === 2 ? 'text-slate-300' :
                      entry.rank === 3 ? 'text-orange-400' : 'text-slate-500'
                    }`}>
                      {entry.rank}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-white text-xs font-bold">
                      {entry.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium truncate ${
                        entry.userId === currentUser.id ? 'text-violet-300' : 'text-white'
                      }`}>
                        {entry.name} {entry.userId === currentUser.id && '(You)'}
                      </p>
                      <p className="text-xs text-slate-500">{entry.points.toLocaleString()} pts</p>
                    </div>
                    {entry.rank <= 3 && (
                      <span className="text-lg">
                        {entry.rank === 1 ? '🥇' : entry.rank === 2 ? '🥈' : '🥉'}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Badges */}
            <div className="p-6 rounded-2xl glass">
              <h3 className="text-sm font-bold text-white mb-4">Achievements</h3>
              <div className="flex flex-wrap gap-3">
                {currentUser.badges.map((badge) => (
                  <div
                    key={badge.id}
                    className="group relative"
                    title={badge.description}
                  >
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${badge.color} flex items-center justify-center text-xl hover:scale-110 transition-transform cursor-pointer`}>
                      {badge.icon}
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-500 mt-3">{currentUser.badges.length} of 8 badges earned</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
