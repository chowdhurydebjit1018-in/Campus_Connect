import { useState } from 'react';
import {
  User as UserIcon,
  MapPin,
  Calendar,
  Award,
  Flame,
  Trophy,
  ListTodo,
  Edit3,
  Save,
  X,
  Plus,
  Code2,
} from 'lucide-react';
import { currentUser } from '../data/mockData';
import { useData } from '../context/DataContext';

export default function ProfilePage() {
  const { getSubmissionsForAmbassador, getTaskById } = useData();
  const mySubmissions = getSubmissionsForAmbassador();
  const [editing, setEditing] = useState(false);
  const [skills, setSkills] = useState(currentUser.skills);
  const [newSkill, setNewSkill] = useState('');
  const [college, setCollege] = useState(currentUser.college);
  const [githubUsername, setGithubUsername] = useState(currentUser.githubUsername);

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    setSkills(skills.filter(s => s !== skill));
  };

  return (
    <div className="flex-1 min-h-screen bg-surface-950">
      <div className="p-6 lg:p-8 max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">Profile</h1>
            <p className="text-slate-400">Manage your ambassador profile and settings.</p>
          </div>
          <button
            onClick={() => setEditing(!editing)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
              editing
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/20'
                : 'bg-white/10 text-white hover:bg-white/15'
            }`}
          >
            {editing ? <Save className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
            {editing ? 'Save Changes' : 'Edit Profile'}
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Profile Card */}
          <div className="space-y-6">
            {/* Avatar & Info */}
            <div className="p-6 rounded-2xl glass text-center">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">
                {currentUser.name.charAt(0)}
              </div>
              <h2 className="text-xl font-bold text-white">{currentUser.name}</h2>
              <p className="text-sm text-violet-400">{currentUser.email}</p>

              <div className="mt-6 space-y-3 text-left">
                <div className="flex items-center gap-3 text-sm">
                  <MapPin className="w-4 h-4 text-slate-500" />
                  {editing ? (
                    <input
                      type="text"
                      value={college}
                      onChange={(e) => setCollege(e.target.value)}
                      className="flex-1 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-500"
                    />
                  ) : (
                    <span className="text-slate-300">{college}</span>
                  )}
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Code2 className="w-4 h-4 text-slate-500" />
                  {editing ? (
                    <input
                      type="text"
                      value={githubUsername}
                      onChange={(e) => setGithubUsername(e.target.value)}
                      className="flex-1 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-500"
                      placeholder="GitHub username"
                    />
                  ) : (
                    <span className="text-slate-300">
                      {githubUsername ? `@${githubUsername}` : 'Not connected'}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Calendar className="w-4 h-4 text-slate-500" />
                  <span className="text-slate-400">Joined {currentUser.joinedAt}</span>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 rounded-xl glass text-center">
                <Trophy className="w-5 h-5 text-amber-400 mx-auto mb-2" />
                <p className="text-xl font-bold text-white">#{currentUser.rank}</p>
                <p className="text-xs text-slate-500">Rank</p>
              </div>
              <div className="p-4 rounded-xl glass text-center">
                <Flame className="w-5 h-5 text-orange-400 mx-auto mb-2" />
                <p className="text-xl font-bold text-white">{currentUser.streak}</p>
                <p className="text-xs text-slate-500">Day Streak</p>
              </div>
              <div className="p-4 rounded-xl glass text-center">
                <ListTodo className="w-5 h-5 text-emerald-400 mx-auto mb-2" />
                <p className="text-xl font-bold text-white">{currentUser.tasksCompleted}</p>
                <p className="text-xs text-slate-500">Tasks Done</p>
              </div>
              <div className="p-4 rounded-xl glass text-center">
                <Award className="w-5 h-5 text-violet-400 mx-auto mb-2" />
                <p className="text-xl font-bold text-white">{currentUser.badges.length}</p>
                <p className="text-xs text-slate-500">Badges</p>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Skills */}
            <div className="p-6 rounded-2xl glass">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <UserIcon className="w-5 h-5 text-violet-400" />
                Skills & Technologies
              </h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-500/10 text-violet-300 text-sm font-medium border border-violet-500/20"
                  >
                    {skill}
                    {editing && (
                      <button onClick={() => removeSkill(skill)} className="text-violet-500 hover:text-red-400">
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </span>
                ))}
              </div>
              {editing && (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addSkill()}
                    placeholder="Add a skill..."
                    className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-500"
                  />
                  <button
                    onClick={addSkill}
                    className="px-4 py-2 rounded-lg bg-violet-600 text-white text-sm hover:bg-violet-500 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Badges */}
            <div className="p-6 rounded-2xl glass">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-400" />
                Achievements
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentUser.badges.map((badge) => (
                  <div
                    key={badge.id}
                    className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/[0.08] transition-all"
                  >
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${badge.color} flex items-center justify-center text-2xl flex-shrink-0 hover:scale-110 hover:shadow-lg hover:shadow-violet-500/20 transition-all duration-300`}>
                      {badge.icon}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{badge.name}</p>
                      <p className="text-xs text-slate-500">{badge.description}</p>
                      <p className="text-xs text-slate-600 mt-1">Earned {badge.earnedAt}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Submission History */}
            <div className="p-6 rounded-2xl glass">
              <h3 className="text-lg font-bold text-white mb-4">Recent Submissions</h3>
              <div className="space-y-3">
                {mySubmissions.map((sub) => {
                  const task = getTaskById(sub.taskId);
                  return (
                    <div key={sub.id} className="flex items-center gap-4 p-4 rounded-xl bg-white/5">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        sub.status === 'approved' ? 'bg-emerald-500/20' :
                        sub.status === 'pending' ? 'bg-amber-500/20' : 'bg-red-500/20'
                      }`}>
                        {sub.status === 'approved' ? (
                          <span className="text-lg">✓</span>
                        ) : sub.status === 'pending' ? (
                          <span className="text-lg">⏳</span>
                        ) : (
                          <span className="text-lg">✕</span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white">{task?.title}</p>
                        <p className="text-xs text-slate-500">{sub.submittedAt}</p>
                      </div>
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                        sub.status === 'approved' ? 'bg-emerald-500/10 text-emerald-400' :
                        sub.status === 'pending' ? 'bg-amber-500/10 text-amber-400' :
                        'bg-red-500/10 text-red-400'
                      }`}>
                        {sub.status}
                      </span>
                      <span className="text-sm font-bold text-violet-400">+{sub.points || task?.points}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
