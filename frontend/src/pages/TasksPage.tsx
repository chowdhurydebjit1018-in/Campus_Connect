import { useState } from 'react';
import {
  Search,
  Filter,
  Clock,
  ExternalLink,
  X,
  Upload,
  Link2,
  FileText,
  CheckCircle2,
  AlertCircle,
  Star,
  Building2,
  UserCircle,
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { taskTypeColors, taskTypeIcons, difficultyColors } from '../data/mockData';

export default function TasksPage() {
  const { getTasksForAmbassador, submitProof: submitToCtx, getSubmissionsForAmbassador } = useData();
  const tasks = getTasksForAmbassador();
  const mySubmissions = getSubmissionsForAmbassador();

  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterDiff, setFilterDiff] = useState<string>('all');
  const [submittingTask, setSubmittingTask] = useState<string | null>(null);
  const [proofLink, setProofLink] = useState('');
  const [proofNotes, setProofNotes] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const filteredTasks = tasks.filter(t => {
    if (filterType !== 'all' && t.type !== filterType) return false;
    if (filterDiff !== 'all' && t.difficulty !== filterDiff) return false;
    if (search && !t.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const handleSubmit = (taskId: string) => {
    if (!proofLink.trim()) return;
    submitToCtx(taskId, proofLink, proofNotes);
    setProofLink('');
    setProofNotes('');
    setSubmittingTask(null);
    setSubmitSuccess(true);
    setTimeout(() => setSubmitSuccess(false), 3000);
  };

  return (
    <div className="flex-1 min-h-screen bg-surface-950">
      <div className="p-6 lg:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-1">Tasks</h1>
          <p className="text-slate-400">Complete tasks, submit proof, and earn points.</p>
        </div>

        {/* Success Toast */}
        {submitSuccess && (
          <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-3 animate-slide-up">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
            <p className="text-sm text-emerald-300">Task submitted successfully! Points will be credited after admin verification.</p>
          </div>
        )}

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tasks..."
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all"
            />
          </div>
          <div className="flex gap-3">
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="pl-9 pr-8 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-500 appearance-none cursor-pointer"
              >
                <option value="all" className="bg-surface-900">All Types</option>
                <option value="social" className="bg-surface-900">Social</option>
                <option value="referral" className="bg-surface-900">Referral</option>
                <option value="content" className="bg-surface-900">Content</option>
                <option value="github" className="bg-surface-900">GitHub</option>
              </select>
            </div>
            <select
              value={filterDiff}
              onChange={(e) => setFilterDiff(e.target.value)}
              className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-500 appearance-none cursor-pointer"
            >
              <option value="all" className="bg-surface-900">All Difficulty</option>
              <option value="easy" className="bg-surface-900">Easy</option>
              <option value="medium" className="bg-surface-900">Medium</option>
              <option value="hard" className="bg-surface-900">Hard</option>
            </select>
          </div>
        </div>

        {/* Task Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4 mb-10">
          {filteredTasks.map((task) => {
            const isSubmitted = mySubmissions.some(s => s.taskId === task.id);
            return (
              <div
                key={task.id}
                className={`p-5 rounded-2xl glass hover:bg-white/[0.08] hover:scale-[1.03] transition-all duration-300 group ${isSubmitted ? 'opacity-60' : ''}`}
              >
                {/* Task Header */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{taskTypeIcons[task.type]}</span>
                    <span className={`text-xs px-2 py-1 rounded-full capitalize ${difficultyColors[task.difficulty]}`}>
                      {task.difficulty}
                    </span>
                  </div>
                  {isSubmitted && (
                    <span className="text-xs px-2 py-1 rounded-full bg-violet-500/20 text-violet-300">Submitted</span>
                  )}
                </div>

                {/* Task Title */}
                <h3 className="text-base font-bold text-white mb-2 group-hover:text-violet-300 transition-colors">
                  {task.title}
                </h3>

                {/* Task Description */}
                <p className="text-sm text-slate-400 mb-3 line-clamp-2 leading-relaxed">
                  {task.description}
                </p>

                {/* Creator Info — Shows who uploaded the task */}
                <div className="flex items-center gap-2 mb-3 p-2.5 rounded-lg bg-white/[0.03] border border-white/5">
                  <UserCircle className="w-4 h-4 text-slate-500 flex-shrink-0" />
                  <span className="text-xs text-slate-400 truncate">{task.creatorName}</span>
                  <span className="text-slate-600">•</span>
                  <Building2 className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                  <span className="text-xs text-slate-500 truncate">{task.creatorOrg}</span>
                </div>

                {/* Task Meta */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <Star className="w-3.5 h-3.5 text-violet-400" />
                    <span className="font-bold text-violet-400">{task.points} pts</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{task.deadline}</span>
                  </div>
                  <span className="text-xs text-slate-600 capitalize">{task.type}</span>
                </div>

                {/* Type indicator bar */}
                <div className={`h-1 rounded-full bg-gradient-to-r ${taskTypeColors[task.type]} opacity-30 group-hover:opacity-60 transition-opacity mb-4`} />

                {/* Submit Button */}
                <button
                  onClick={() => !isSubmitted && setSubmittingTask(task.id)}
                  disabled={isSubmitted}
                  className={`w-full py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isSubmitted
                      ? 'bg-white/5 text-slate-500 cursor-not-allowed'
                      : 'bg-white/10 text-white hover:bg-gradient-to-r hover:from-violet-600 hover:to-cyan-500 hover:shadow-lg hover:shadow-violet-500/20 hover:scale-[1.02]'
                  }`}
                >
                  {isSubmitted ? '✓ Submitted' : 'Submit Proof'}
                </button>
              </div>
            );
          })}
        </div>

        {/* My Submissions */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">My Submissions</h2>
          <div className="rounded-2xl glass overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider p-4">Task</th>
                    <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider p-4">Proof</th>
                    <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider p-4">Points</th>
                    <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider p-4">Status</th>
                    <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider p-4">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {mySubmissions.length === 0 ? (
                    <tr><td colSpan={5} className="p-8 text-center text-slate-500 text-sm">No submissions yet. Complete a task above!</td></tr>
                  ) : (
                    mySubmissions.map((sub) => {
                      const task = tasks.find(t => t.id === sub.taskId);
                      return (
                        <tr key={sub.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                          <td className="p-4">
                            <p className="text-sm text-white font-medium">{sub.taskTitle || task?.title || 'Unknown'}</p>
                            <p className="text-xs text-slate-500">{sub.notes}</p>
                          </td>
                          <td className="p-4">
                            <a href={sub.proofUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-violet-400 hover:text-violet-300 flex items-center gap-1">
                              <ExternalLink className="w-3 h-3" /> View Proof
                            </a>
                          </td>
                          <td className="p-4">
                            <span className="text-sm font-bold text-violet-400">+{sub.points || task?.points}</span>
                          </td>
                          <td className="p-4">
                            <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                              sub.status === 'approved' ? 'bg-emerald-500/10 text-emerald-400' :
                              sub.status === 'rejected' ? 'bg-red-500/10 text-red-400' :
                              'bg-amber-500/10 text-amber-400'
                            }`}>
                              {sub.status.charAt(0).toUpperCase() + sub.status.slice(1)}
                            </span>
                          </td>
                          <td className="p-4 text-sm text-slate-500">{sub.submittedAt}</td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Submit Modal */}
        {submittingTask && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setSubmittingTask(null)}>
            <div className="w-full max-w-md rounded-2xl bg-surface-900 border border-white/10 p-6" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-white">Submit Proof</h3>
                <button onClick={() => setSubmittingTask(null)} className="text-slate-500 hover:text-white"><X className="w-5 h-5" /></button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-2"><Link2 className="w-4 h-4" /> Proof Link</label>
                  <input type="url" value={proofLink} onChange={(e) => setProofLink(e.target.value)} placeholder="https://twitter.com/your-post or https://github.com/..." className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-2"><FileText className="w-4 h-4" /> Notes (optional)</label>
                  <textarea value={proofNotes} onChange={(e) => setProofNotes(e.target.value)} placeholder="Add any notes about your submission..." rows={3} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all text-sm resize-none" />
                </div>
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-amber-300">Make sure your proof is accessible. Links to tweets, posts, repos, or screenshots are accepted.</p>
                </div>
                <button onClick={() => handleSubmit(submittingTask)} disabled={!proofLink.trim()} className={`w-full py-3 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${proofLink.trim() ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white hover:shadow-lg hover:shadow-violet-500/20' : 'bg-white/5 text-slate-500 cursor-not-allowed'}`}>
                  <Upload className="w-4 h-4" /> Submit Task
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
