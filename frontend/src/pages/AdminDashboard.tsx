import { useState } from 'react';
import {
  Users,
  TrendingUp,
  ListTodo,
  Zap,
  BarChart3,
  Calendar,
  ArrowUpRight,
  Activity,
  CheckCircle2,
  XCircle,
  Clock,
  Eye,
  ExternalLink,
  Plus,
  X,
  UserCircle,
  Building2,
  Filter,
  Sparkles,
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { useAuth } from '../App';
import { adminStats, taskTypeIcons, difficultyColors } from '../data/mockData';
import { Task } from '../types';

export default function AdminDashboard() {
  const { tasks, addTask, getSubmissionsForAdmin, approveSubmission, rejectSubmission, getPendingCount } = useData();
  const { user } = useAuth();
  const allSubmissions = getSubmissionsForAdmin();
  const pendingCount = getPendingCount();

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showProofModal, setShowProofModal] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [tab, setTab] = useState<'overview' | 'submissions' | 'tasks'>('overview');

  // Create task form state
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newType, setNewType] = useState<Task['type']>('social');
  const [newPoints, setNewPoints] = useState(50);
  const [newDeadline, setNewDeadline] = useState('2025-04-01');
  const [newDifficulty, setNewDifficulty] = useState<Task['difficulty']>('easy');
  const [newVerification, setNewVerification] = useState<Task['verificationType']>('manual');
  const [createSuccess, setCreateSuccess] = useState(false);

  const maxSignups = Math.max(...adminStats.weeklySignups.map(d => d.signups));

  const filteredSubmissions = allSubmissions.filter(s => filterStatus === 'all' || s.status === filterStatus);
  const proofSubmission = allSubmissions.find(s => s.id === showProofModal);

  const handleCreateTask = () => {
    if (!newTitle.trim() || !newDesc.trim()) return;
    addTask({
      title: newTitle,
      description: newDesc,
      type: newType,
      points: newPoints,
      deadline: newDeadline,
      difficulty: newDifficulty,
      verificationType: newVerification,
      status: 'active',
      createdBy: user?.id || 'a1',
      creatorName: user?.name || 'Sarah Chen',
      creatorOrg: user?.organization || 'CampusConnect Inc.',
    });
    setNewTitle('');
    setNewDesc('');
    setNewType('social');
    setNewPoints(50);
    setNewDeadline('2025-04-01');
    setNewDifficulty('easy');
    setNewVerification('manual');
    setShowCreateModal(false);
    setCreateSuccess(true);
    setTimeout(() => setCreateSuccess(false), 3000);
  };

  return (
    <div className="flex-1 min-h-screen bg-surface-950">
      <div className="p-6 lg:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white mb-1 flex items-center gap-3">
              <Activity className="w-8 h-8 text-amber-400" /> Admin Dashboard
            </h1>
            <p className="text-slate-400">Manage tasks, review submissions, and track performance.</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-semibold hover:shadow-lg hover:shadow-violet-500/25 hover:scale-105 transition-all duration-300"
          >
            <Plus className="w-5 h-5" /> Create Task
          </button>
        </div>

        {/* Success Toast */}
        {createSuccess && (
          <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-3 animate-slide-up">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
            <p className="text-sm text-emerald-300">Task created successfully! It's now visible to all ambassadors.</p>
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-1 mb-6 p-1 rounded-xl bg-white/5 w-fit">
          {(['overview', 'submissions', 'tasks'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 capitalize ${
                tab === t
                  ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {t}
              {t === 'submissions' && pendingCount > 0 && (
                <span className="ml-2 px-2 py-0.5 rounded-full bg-amber-500 text-amber-900 text-xs font-bold">{pendingCount}</span>
              )}
            </button>
          ))}
        </div>

        {/* === OVERVIEW TAB === */}
        {tab === 'overview' && (
          <>
            {/* Stats Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                { label: 'Total Ambassadors', value: adminStats.totalAmbassadors.toString(), icon: Users, color: 'from-violet-500 to-purple-600', change: '+12 this week' },
                { label: 'Engagement Rate', value: `${adminStats.engagementRate}%`, icon: TrendingUp, color: 'from-emerald-500 to-green-600', change: '+5% vs last month' },
                { label: 'Tasks Completed', value: adminStats.tasksCompleted.toLocaleString(), icon: ListTodo, color: 'from-cyan-500 to-blue-600', change: '+89 this week' },
                { label: 'Points Distributed', value: `${(adminStats.totalPointsDistributed / 1000).toFixed(0)}K`, icon: Zap, color: 'from-amber-500 to-orange-600', change: '+12K this week' },
              ].map((stat) => (
                <div key={stat.label} className="p-5 rounded-2xl glass group hover:bg-white/[0.08] hover:scale-105 transition-all duration-300 cursor-default">
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <stat.icon className="w-5 h-5 text-white" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-emerald-400" />
                  </div>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
                  <p className="text-xs text-emerald-400 mt-2">{stat.change}</p>
                </div>
              ))}
            </div>

            {/* Pending Submissions Quick View */}
            {pendingCount > 0 && (
              <div className="mb-6 p-5 rounded-2xl bg-gradient-to-r from-amber-600/15 to-orange-600/15 border border-amber-500/20">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center">
                      <Clock className="w-4 h-4 text-amber-400" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{pendingCount} Pending Submissions</p>
                      <p className="text-xs text-slate-400">Ambassadors are waiting for review</p>
                    </div>
                  </div>
                  <button onClick={() => setTab('submissions')} className="px-4 py-2 rounded-lg bg-amber-500/20 text-amber-400 text-sm font-medium hover:bg-amber-500/30 hover:scale-105 transition-all">
                    Review Now →
                  </button>
                </div>
              </div>
            )}

            <div className="grid lg:grid-cols-3 gap-6">
              {/* Weekly Signups */}
              <div className="lg:col-span-2 p-6 rounded-2xl glass">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-bold text-white flex items-center gap-2"><Calendar className="w-5 h-5 text-violet-400" /> Weekly Signups</h2>
                  <span className="text-sm text-emerald-400">↑ 40% growth</span>
                </div>
                <div className="flex items-end gap-4 h-48">
                  {adminStats.weeklySignups.map((d, i) => (
                    <div key={d.week} className="flex-1 flex flex-col items-center gap-2">
                      <span className="text-xs text-slate-400 font-medium">{d.signups}</span>
                      <div className="w-full rounded-t-lg bg-gradient-to-t from-violet-600 to-emerald-500 transition-all duration-500 hover:opacity-80" style={{ height: `${(d.signups / maxSignups) * 160}px`, opacity: 0.6 + (i / adminStats.weeklySignups.length) * 0.4 }} />
                      <span className="text-xs text-slate-500">{d.week}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Top Colleges */}
              <div className="p-6 rounded-2xl glass">
                <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2"><BarChart3 className="w-4 h-4 text-cyan-400" /> Top Colleges</h3>
                <div className="space-y-3">
                  {adminStats.topColleges.map((college, i) => (
                    <div key={college.name} className="flex items-center gap-3">
                      <span className="text-sm font-bold text-slate-500 w-5 text-center">{i + 1}</span>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-white">{college.name}</span>
                          <span className="text-xs text-violet-400 font-bold">{college.count}</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-white/10">
                          <div className="h-1.5 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" style={{ width: `${(college.count / adminStats.topColleges[0].count) * 100}%` }} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {/* === SUBMISSIONS TAB === */}
        {tab === 'submissions' && (
          <div>
            {/* Filter Bar */}
            <div className="flex items-center gap-3 mb-6">
              <Filter className="w-5 h-5 text-slate-500" />
              {(['all', 'pending', 'approved', 'rejected'] as const).map(status => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 capitalize ${
                    filterStatus === status
                      ? status === 'pending' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        : status === 'approved' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : status === 'rejected' ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                        : 'bg-violet-500/20 text-violet-400 border border-violet-500/30'
                      : 'bg-white/5 text-slate-400 hover:bg-white/10'
                  }`}
                >
                  {status} {status === 'pending' && `(${pendingCount})`}
                </button>
              ))}
            </div>

            {/* Submission Cards */}
            <div className="space-y-3">
              {filteredSubmissions.length === 0 ? (
                <div className="p-12 text-center rounded-2xl glass">
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
                  <p className="text-lg font-bold text-white">All caught up!</p>
                  <p className="text-sm text-slate-400">No {filterStatus === 'all' ? '' : filterStatus} submissions to review.</p>
                </div>
              ) : (
                filteredSubmissions.map(sub => (
                  <div
                    key={sub.id}
                    className={`p-5 rounded-2xl glass hover:bg-white/[0.06] transition-all duration-300 ${
                      sub.status === 'pending' ? 'border-l-4 border-l-amber-500' :
                      sub.status === 'approved' ? 'border-l-4 border-l-emerald-500' :
                      'border-l-4 border-l-red-500'
                    }`}
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                      {/* Ambassador Info */}
                      <div className="flex items-center gap-3 lg:w-56">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                          {sub.userName.charAt(0)}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-white truncate">{sub.userName}</p>
                          <p className="text-xs text-slate-500 truncate">{sub.userCollege}</p>
                        </div>
                      </div>

                      {/* Task Info */}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white">{sub.taskTitle || 'Task'}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-slate-500 capitalize">{sub.taskType}</span>
                          <span className="text-slate-700">•</span>
                          <span className="text-xs font-bold text-violet-400">+{sub.points} pts</span>
                          <span className="text-slate-700">•</span>
                          <span className="text-xs text-slate-500">{sub.submittedAt}</span>
                        </div>
                        {sub.notes && (
                          <p className="text-xs text-slate-400 mt-1.5 italic">"{sub.notes}"</p>
                        )}
                      </div>

                      {/* Status + Actions */}
                      <div className="flex items-center gap-3">
                        <span className={`text-xs px-3 py-1.5 rounded-full font-medium ${
                          sub.status === 'approved' ? 'bg-emerald-500/10 text-emerald-400' :
                          sub.status === 'rejected' ? 'bg-red-500/10 text-red-400' :
                          'bg-amber-500/10 text-amber-400'
                        }`}>
                          {sub.status.charAt(0).toUpperCase() + sub.status.slice(1)}
                        </span>

                        <button
                          onClick={() => setShowProofModal(sub.id)}
                          className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                          title="View proof"
                        >
                          <Eye className="w-4 h-4" />
                        </button>

                        {sub.status === 'pending' && (
                          <>
                            <button
                              onClick={() => approveSubmission(sub.id)}
                              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-500/15 text-emerald-400 text-sm font-medium hover:bg-emerald-500/25 hover:scale-105 transition-all duration-200"
                            >
                              <CheckCircle2 className="w-4 h-4" /> Accept
                            </button>
                            <button
                              onClick={() => rejectSubmission(sub.id)}
                              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-red-500/15 text-red-400 text-sm font-medium hover:bg-red-500/25 hover:scale-105 transition-all duration-200"
                            >
                              <XCircle className="w-4 h-4" /> Decline
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* === TASKS TAB === */}
        {tab === 'tasks' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-white">All Tasks ({tasks.length})</h2>
              <button
                onClick={() => setShowCreateModal(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 text-white text-sm font-medium hover:bg-gradient-to-r hover:from-violet-600 hover:to-cyan-500 hover:scale-[1.02] transition-all duration-200"
              >
                <Plus className="w-4 h-4" /> Add New Task
              </button>
            </div>
            <div className="space-y-3">
              {tasks.map(task => (
                <div key={task.id} className="p-5 rounded-2xl glass hover:bg-white/[0.06] transition-all duration-300">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-3">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <span className="text-xl">{taskTypeIcons[task.type]}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-white">{task.title}</p>
                        <div className="flex flex-wrap items-center gap-2 mt-1">
                          <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${difficultyColors[task.difficulty]}`}>{task.difficulty}</span>
                          <span className="text-xs text-slate-500 capitalize">{task.type}</span>
                          <span className="text-xs font-bold text-violet-400">+{task.points} pts</span>
                          <span className="text-xs text-slate-500 flex items-center gap-1"><Clock className="w-3 h-3" />{task.deadline}</span>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${task.verificationType === 'auto' ? 'bg-cyan-500/10 text-cyan-400' : 'bg-amber-500/10 text-amber-400'}`}>{task.verificationType}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 pl-9 lg:pl-0">
                      <UserCircle className="w-3.5 h-3.5 text-slate-500" />
                      <span className="text-xs text-slate-400">{task.creatorName}</span>
                      <span className="text-slate-700">•</span>
                      <Building2 className="w-3.5 h-3.5 text-slate-500" />
                      <span className="text-xs text-slate-500">{task.creatorOrg}</span>
                      <span className={`ml-2 text-xs px-2 py-0.5 rounded-full ${task.status === 'active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-500/10 text-slate-400'}`}>{task.status}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Create Task Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowCreateModal(false)}>
            <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-surface-900 border border-white/10 p-6" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-bold text-white">Create New Task</h3>
                  <p className="text-sm text-slate-400 mt-1">This task will be visible to all ambassadors as created by <span className="text-violet-400">{user?.name}</span> from <span className="text-cyan-400">{user?.organization}</span></p>
                </div>
                <button onClick={() => setShowCreateModal(false)} className="text-slate-500 hover:text-white"><X className="w-5 h-5" /></button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Task Title</label>
                  <input type="text" value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder="e.g., Share CampusConnect on Twitter" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
                  <textarea value={newDesc} onChange={e => setNewDesc(e.target.value)} placeholder="Detailed description of what the ambassador needs to do..." rows={3} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all text-sm resize-none" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Type</label>
                    <select value={newType} onChange={e => setNewType(e.target.value as Task['type'])} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-500 appearance-none cursor-pointer">
                      <option value="social" className="bg-surface-900">📱 Social</option>
                      <option value="referral" className="bg-surface-900">🤝 Referral</option>
                      <option value="content" className="bg-surface-900">✍️ Content</option>
                      <option value="github" className="bg-surface-900">💻 GitHub</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Difficulty</label>
                    <select value={newDifficulty} onChange={e => setNewDifficulty(e.target.value as Task['difficulty'])} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-500 appearance-none cursor-pointer">
                      <option value="easy" className="bg-surface-900">Easy</option>
                      <option value="medium" className="bg-surface-900">Medium</option>
                      <option value="hard" className="bg-surface-900">Hard</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Points</label>
                    <input type="number" value={newPoints} onChange={e => setNewPoints(Number(e.target.value))} min={10} max={500} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-500 transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Deadline</label>
                    <input type="date" value={newDeadline} onChange={e => setNewDeadline(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-500 transition-all" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Verification</label>
                  <select value={newVerification} onChange={e => setNewVerification(e.target.value as Task['verificationType'])} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-500 appearance-none cursor-pointer">
                    <option value="manual" className="bg-surface-900">Manual (Admin reviews)</option>
                    <option value="auto" className="bg-surface-900">Auto (System verifies)</option>
                  </select>
                </div>

                {/* Creator Preview */}
                <div className="p-4 rounded-xl glass">
                  <p className="text-xs text-slate-500 mb-2">Task will appear as created by:</p>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-white text-xs font-bold">{user?.name?.charAt(0)}</div>
                    <div>
                      <p className="text-sm font-medium text-white">{user?.name}</p>
                      <p className="text-xs text-cyan-400">{user?.organization}</p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleCreateTask}
                  disabled={!newTitle.trim() || !newDesc.trim()}
                  className={`w-full py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
                    newTitle.trim() && newDesc.trim()
                      ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white hover:shadow-lg hover:shadow-violet-500/20 hover:scale-[1.02]'
                      : 'bg-white/5 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  <Sparkles className="w-4 h-4" /> Publish Task
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Proof Detail Modal */}
        {showProofModal && proofSubmission && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowProofModal(null)}>
            <div className="w-full max-w-md rounded-2xl bg-surface-900 border border-white/10 p-6" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-white">Submission Proof</h3>
                <button onClick={() => setShowProofModal(null)} className="text-slate-500 hover:text-white"><X className="w-5 h-5" /></button>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-white text-sm font-bold">{proofSubmission.userName.charAt(0)}</div>
                  <div>
                    <p className="text-sm font-bold text-white">{proofSubmission.userName}</p>
                    <p className="text-xs text-slate-500">{proofSubmission.userCollege}</p>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-white/5">
                  <p className="text-xs text-slate-500 mb-1">Task</p>
                  <p className="text-sm text-white">{proofSubmission.taskTitle}</p>
                </div>
                <div className="p-4 rounded-xl bg-white/5">
                  <p className="text-xs text-slate-500 mb-1">Notes</p>
                  <p className="text-sm text-white">{proofSubmission.notes || 'No notes provided'}</p>
                </div>
                <div className="p-4 rounded-xl bg-white/5">
                  <p className="text-xs text-slate-500 mb-1">Proof Link</p>
                  <a href={proofSubmission.proofUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-violet-400 hover:text-violet-300 flex items-center gap-1 break-all">
                    <ExternalLink className="w-3 h-3 flex-shrink-0" /> {proofSubmission.proofUrl}
                  </a>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Submitted {proofSubmission.submittedAt}</span>
                  <span className="font-bold text-violet-400">+{proofSubmission.points} pts</span>
                </div>
                {proofSubmission.status === 'pending' && (
                  <div className="flex gap-3 pt-2">
                    <button onClick={() => { approveSubmission(proofSubmission.id); setShowProofModal(null); }} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-500/15 text-emerald-400 font-medium hover:bg-emerald-500/25 hover:scale-[1.02] transition-all">
                      <CheckCircle2 className="w-4 h-4" /> Accept
                    </button>
                    <button onClick={() => { rejectSubmission(proofSubmission.id); setShowProofModal(null); }} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-red-500/15 text-red-400 font-medium hover:bg-red-500/25 hover:scale-[1.02] transition-all">
                      <XCircle className="w-4 h-4" /> Decline
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
