import { useState, useEffect, useRef } from 'react';
import {
  Search,
  Loader2,
  AlertCircle,
  Star,
  GitFork,
  BookOpen,
  TrendingUp,
  Activity,
  Eye,
  Clock,
  Lightbulb,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Brain,
  Zap,
  ArrowRight,
  Sparkles,
  Target,
} from 'lucide-react';
import { analyzeGitHub } from '../utils/githubAnalyzer';
import { GitHubAnalysis } from '../types';

function ScoreCircle({ score, size = 160 }: { score: number; size?: number }) {
  const [animated, setAnimated] = useState(0);
  const r = (size - 16) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (animated / 100) * circumference;

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(score), 100);
    return () => clearTimeout(timer);
  }, [score]);

  const color = score >= 80 ? '#22c55e' : score >= 60 ? '#eab308' : score >= 40 ? '#f97316' : '#ef4444';

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg className="w-full h-full transform -rotate-90">
        <circle cx={size/2} cy={size/2} r={r} stroke="rgba(255,255,255,0.08)" strokeWidth="10" fill="none" />
        <circle
          cx={size/2} cy={size/2} r={r}
          stroke={color}
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-[2s] ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-5xl font-bold text-white">{animated}</span>
        <span className="text-sm text-slate-400">/100</span>
      </div>
    </div>
  );
}

function MetricBar({ label, value, maxVal, icon: Icon, color }: { label: string; value: number; maxVal: number; icon: React.ElementType; color: string }) {
  const [width, setWidth] = useState(0);
  const pct = (value / maxVal) * 100;

  useEffect(() => {
    const timer = setTimeout(() => setWidth(pct), 200);
    return () => clearTimeout(timer);
  }, [pct]);

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Icon className="w-4 h-4 text-slate-400" />
          <span className="text-sm text-slate-300">{label}</span>
        </div>
        <span className="text-sm font-bold text-white">{value}/{maxVal}</span>
      </div>
      <div className="w-full h-2.5 rounded-full bg-white/10">
        <div
          className={`h-2.5 rounded-full transition-all duration-[1.5s] ease-out ${color}`}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

function TypingText({ text, speed = 8 }: { text: string; speed?: number }) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed('');
    setDone(false);
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(interval);
        setDone(true);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  return (
    <span>
      {displayed}
      {!done && <span className="inline-block w-0.5 h-4 bg-cyan-400 animate-pulse ml-0.5 align-middle" />}
    </span>
  );
}

export default function AnalyzerPage() {
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [analysis, setAnalysis] = useState<GitHubAnalysis | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleAnalyze = async () => {
    if (!username.trim()) return;
    setLoading(true);
    setError('');
    setAnalysis(null);
    try {
      const result = await analyzeGitHub(username.trim());
      setAnalysis(result);
    } catch (err: any) {
      setError(err.message || 'Failed to analyze GitHub profile');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleAnalyze();
  };

  const recruiterColor = analysis
    ? analysis.recruiterReady >= 80
      ? 'text-emerald-400'
      : analysis.recruiterReady >= 60
      ? 'text-amber-400'
      : 'text-red-400'
    : '';

  const difficultyBadge: Record<string, string> = {
    easy: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
    medium: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
    hard: 'bg-red-500/15 text-red-400 border-red-500/20',
  };

  return (
    <div className="flex-1 min-h-screen bg-surface-950">
      <div className="p-6 lg:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-1 flex items-center gap-3">
            🔍 GitHub Analyzer
          </h1>
          <p className="text-slate-400">Enter any GitHub username and get recruiter-ready feedback in under 2 minutes.</p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mb-10">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input
                ref={inputRef}
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Enter GitHub username (e.g., torvalds)"
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30 transition-all text-lg"
              />
            </div>
            <button
              onClick={handleAnalyze}
              disabled={loading || !username.trim()}
              className={`px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 ${
                loading || !username.trim()
                  ? 'bg-white/5 text-slate-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white hover:shadow-xl hover:shadow-violet-500/25 hover:scale-105'
              }`}
            >
              {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : 'Analyze'}
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-8 max-w-2xl p-5 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-start gap-3 animate-slide-up">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-red-300 font-medium">Analysis Failed</p>
              <p className="text-sm text-red-400/80 mt-1">{error}</p>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
            <div className="relative">
              <div className="w-24 h-24 rounded-full border-4 border-white/10 border-t-violet-500 animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-violet-400 animate-spin" style={{ animationDirection: 'reverse' }} />
              </div>
            </div>
            <p className="text-lg text-white mt-6 font-medium">Analyzing GitHub Profile...</p>
            <div className="flex items-center gap-6 mt-4">
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <div className="w-2 h-2 rounded-full bg-violet-500 animate-pulse" /> Fetching repos
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" /> Scoring quality
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Generating AI insights
              </div>
            </div>
          </div>
        )}

        {/* Results */}
        {analysis && !loading && (
          <div className="animate-slide-up space-y-6">
            {/* Profile + Score Header */}
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Profile Card */}
              <div className="p-6 rounded-2xl glass flex items-center gap-5 hover:scale-[1.02] transition-transform duration-300">
                <img src={analysis.avatarUrl} alt={analysis.displayName} className="w-20 h-20 rounded-2xl border-2 border-white/10" />
                <div>
                  <h2 className="text-xl font-bold text-white">{analysis.displayName}</h2>
                  <p className="text-sm text-violet-400">@{analysis.username}</p>
                  <p className="text-sm text-slate-400 mt-1 line-clamp-2">{analysis.bio}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="text-xs text-slate-500">{analysis.publicRepos} repos</span>
                    <span className="text-xs text-slate-500">{analysis.followers} followers</span>
                  </div>
                </div>
              </div>

              {/* Score Circle */}
              <div className="p-6 rounded-2xl glass flex flex-col items-center justify-center hover:scale-[1.02] transition-transform duration-300">
                <ScoreCircle score={analysis.score} />
                <p className="text-sm text-slate-400 mt-3">GitHub Profile Score</p>
                <p className={`text-lg font-bold mt-1 ${recruiterColor}`}>
                  {analysis.recruiterReady}% Recruiter Ready
                </p>
              </div>

              {/* Quick Stats */}
              <div className="p-6 rounded-2xl glass">
                <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-cyan-400" /> Score Breakdown
                </h3>
                <div className="space-y-4">
                  <MetricBar label="Repo Quality" value={analysis.repoQuality} maxVal={30} icon={Star} color="bg-gradient-to-r from-violet-500 to-purple-500" />
                  <MetricBar label="Activity" value={analysis.activity} maxVal={25} icon={Activity} color="bg-gradient-to-r from-cyan-500 to-blue-500" />
                  <MetricBar label="Readability" value={analysis.readability} maxVal={20} icon={BookOpen} color="bg-gradient-to-r from-emerald-500 to-green-500" />
                  <MetricBar label="Popularity" value={analysis.popularity} maxVal={15} icon={TrendingUp} color="bg-gradient-to-r from-amber-500 to-orange-500" />
                  <MetricBar label="Consistency" value={analysis.consistency} maxVal={10} icon={Clock} color="bg-gradient-to-r from-pink-500 to-red-500" />
                </div>
              </div>
            </div>

            {/* ⭐ AI SUMMARY CARD — THE HERO SECTION */}
            <div className="relative overflow-hidden p-8 rounded-2xl bg-gradient-to-br from-violet-600/20 via-surface-900/50 to-cyan-600/20 border border-violet-500/20 hover:border-violet-500/40 transition-all duration-500">
              {/* Shimmer overlay */}
              <div className="absolute inset-0 animate-shimmer pointer-events-none" />

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center">
                    <Brain className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      AI Feedback
                      <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 font-semibold">AI</span>
                    </h3>
                    <p className="text-sm text-slate-400">{analysis.aiTitle}</p>
                  </div>
                  <span className="text-3xl ml-auto">{analysis.aiEmoji}</span>
                </div>

                <p className="text-base text-slate-200 leading-relaxed mb-6">
                  <TypingText text={analysis.aiSummary} speed={6} />
                </p>

                {/* Weekly Potential */}
                <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                  <Zap className="w-5 h-5 text-amber-400 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white">Weekly Improvement Potential</p>
                    <p className="text-xs text-slate-400">Based on completing easy & medium actions below</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-emerald-400">+{analysis.weeklyPotential}</p>
                    <p className="text-xs text-slate-500">points/week</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Top Priority Actions */}
            <div className="p-6 rounded-2xl glass">
              <h3 className="text-lg font-bold text-white mb-5 flex items-center gap-2">
                <Target className="w-5 h-5 text-emerald-400" />
                Top Priority Actions
                <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 ml-2">Sorted by Impact</span>
              </h3>
              <div className="grid md:grid-cols-2 gap-3">
                {analysis.topActions.map((action, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/[0.08] hover:border-violet-500/20 hover:scale-[1.02] transition-all duration-300 cursor-default group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0 group-hover:scale-110 transition-transform">
                      {i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white font-medium leading-snug">{action.action}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-medium">
                          {action.impact}
                        </span>
                        <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${difficultyBadge[action.difficulty]}`}>
                          {action.difficulty}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Before vs After Comparison */}
            {analysis.beforeAfter.length > 0 && (
              <div className="p-6 rounded-2xl glass">
                <h3 className="text-lg font-bold text-white mb-5 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  Before vs After Improvement
                  <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400 ml-2">Projected</span>
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {analysis.beforeAfter.map((ba, i) => (
                    <div key={i} className="p-5 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-all">
                      <p className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                        {ba.area}
                        <span className="text-xs font-bold text-emerald-400">+{ba.boost} pts</span>
                      </p>
                      <div className="space-y-2">
                        <div className="flex items-start gap-2">
                          <span className="text-xs bg-red-500/15 text-red-400 px-1.5 py-0.5 rounded font-bold mt-0.5">NOW</span>
                          <p className="text-sm text-red-300/80">{ba.current}</p>
                        </div>
                        <div className="flex items-center gap-2 text-slate-600">
                          <div className="flex-1 border-t border-dashed border-slate-700" />
                          <ArrowRight className="w-4 h-4" />
                          <div className="flex-1 border-t border-dashed border-slate-700" />
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-xs bg-emerald-500/15 text-emerald-400 px-1.5 py-0.5 rounded font-bold mt-0.5">AFTER</span>
                          <p className="text-sm text-emerald-300/80">{ba.improved}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="grid lg:grid-cols-2 gap-6">
              {/* Insights */}
              <div className="p-6 rounded-2xl glass hover:scale-[1.01] transition-transform duration-300">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Eye className="w-5 h-5 text-amber-400" /> Recruiter Insights
                </h3>
                {analysis.insights.length > 0 ? (
                  <div className="space-y-3">
                    {analysis.insights.map((insight, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-amber-500/5 border border-amber-500/10 hover:bg-amber-500/10 transition-colors">
                        <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-amber-200">{insight}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    <p className="text-sm text-emerald-300">Great profile! No major issues found.</p>
                  </div>
                )}
              </div>

              {/* Suggestions */}
              <div className="p-6 rounded-2xl glass hover:scale-[1.01] transition-transform duration-300">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-cyan-400" /> Improvement Suggestions
                </h3>
                <div className="space-y-3">
                  {analysis.suggestions.map((suggestion, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-cyan-500/5 border border-cyan-500/10 hover:bg-cyan-500/10 transition-colors">
                      <span className="text-sm text-cyan-400 font-bold flex-shrink-0 w-5">{i + 1}.</span>
                      <p className="text-sm text-cyan-200">{suggestion}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Repo Analysis Table */}
            {analysis.repoAnalysis.length > 0 && (
              <div className="p-6 rounded-2xl glass">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Star className="w-5 h-5 text-violet-400" /> Top Repository Analysis
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider p-3">Repository</th>
                        <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider p-3">Language</th>
                        <th className="text-center text-xs font-medium text-slate-500 uppercase tracking-wider p-3">Stars</th>
                        <th className="text-center text-xs font-medium text-slate-500 uppercase tracking-wider p-3">Forks</th>
                        <th className="text-center text-xs font-medium text-slate-500 uppercase tracking-wider p-3">Score</th>
                        <th className="text-center text-xs font-medium text-slate-500 uppercase tracking-wider p-3">Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      {analysis.repoAnalysis.map((repo) => (
                        <tr key={repo.name} className="border-b border-white/5 hover:bg-white/5 hover:scale-[1.005] transition-all duration-200">
                          <td className="p-3">
                            <a href={repo.url} target="_blank" rel="noopener noreferrer" className="text-sm text-violet-400 hover:text-violet-300 flex items-center gap-1.5 transition-colors">
                              {repo.name}
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </td>
                          <td className="p-3"><span className="text-sm text-slate-300">{repo.language || '—'}</span></td>
                          <td className="p-3 text-center">
                            <span className="text-sm text-amber-400 flex items-center justify-center gap-1">
                              <Star className="w-3.5 h-3.5" /> {repo.stars}
                            </span>
                          </td>
                          <td className="p-3 text-center">
                            <span className="text-sm text-slate-400 flex items-center justify-center gap-1">
                              <GitFork className="w-3.5 h-3.5" /> {repo.forks}
                            </span>
                          </td>
                          <td className="p-3 text-center">
                            <span className={`text-sm font-bold ${repo.score >= 70 ? 'text-emerald-400' : repo.score >= 40 ? 'text-amber-400' : 'text-red-400'}`}>
                              {repo.score}
                            </span>
                          </td>
                          <td className="p-3 text-center">
                            {repo.hasDescription ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 mx-auto" />
                            ) : (
                              <AlertCircle className="w-4 h-4 text-red-400 mx-auto" />
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Empty State */}
        {!analysis && !loading && !error && (
          <div className="text-center py-20 animate-fade-in">
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 flex items-center justify-center mx-auto mb-6">
              <Search className="w-10 h-10 text-violet-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Analyze Your GitHub Profile</h3>
            <p className="text-slate-400 max-w-md mx-auto mb-6">
              Enter a GitHub username above to get a comprehensive analysis with recruiter-ready insights and improvement suggestions.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {['torvalds', 'gaearon', 'sindresorhus', 'tj'].map((name) => (
                <button
                  key={name}
                  onClick={() => setUsername(name)}
                  className="px-4 py-2 rounded-xl bg-white/5 text-sm text-slate-400 hover:text-white hover:bg-violet-600/20 hover:scale-105 transition-all duration-200"
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
