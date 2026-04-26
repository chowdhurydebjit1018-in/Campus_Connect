import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Zap,
  Trophy,
  ListTodo,
  Brain,
  ArrowRight,
  Sparkles,
  BarChart3,
  Star,
  GitBranch,
  Users,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>
  );
}

const scoreCard = { score: 78, label: 'Recruiter Ready' };

const features = [
  {
    icon: ListTodo,
    title: 'Gamified Tasks',
    desc: 'Complete tasks, earn points, unlock achievements. Make growth addictive.',
    color: 'from-violet-500 to-purple-600',
  },
  {
    icon: Trophy,
    title: 'Live Leaderboards',
    desc: 'Compete with ambassadors worldwide. Climb ranks, earn recognition.',
    color: 'from-amber-500 to-orange-600',
  },
  {
    icon: Brain,
    title: 'GitHub AI Insights',
    desc: 'Get recruiter-ready feedback on your GitHub in under 2 minutes.',
    color: 'from-cyan-500 to-blue-600',
  },
];

const stats = [
  { icon: Users, value: '500+', label: 'Ambassadors' },
  { icon: BarChart3, value: '50+', label: 'Organizations' },
  { icon: CheckCircle2, value: '10K+', label: 'Tasks Completed' },
  { icon: Star, value: '98%', label: 'Satisfaction' },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimatedScore((prev) => {
        if (prev >= scoreCard.score) {
          clearInterval(interval);
          return scoreCard.score;
        }
        return prev + 1;
      });
    }, 20);
    return () => clearInterval(interval);
  }, []);

  const circumference = 2 * Math.PI * 54;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  return (
    <div className="min-h-screen bg-surface-950 overflow-x-hidden">
      {/* Hero Section */}
      <div className="relative">
        {/* Background gradient orbs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl" />
        <div className="absolute top-20 right-1/4 w-80 h-80 bg-cyan-600/15 rounded-full blur-3xl" />

        {/* Navbar */}
        <nav className="relative z-10 max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-white">CampusConnect<span className="text-violet-400"> AI</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-slate-400 hover:text-white transition-colors text-sm">Features</a>
            <a href="#analyzer-preview" className="text-slate-400 hover:text-white transition-colors text-sm">GitHub Analyzer</a>
            <a href="#demo" className="text-slate-400 hover:text-white transition-colors text-sm">Demo</a>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/login')}
              className="px-4 py-2 text-sm text-slate-300 hover:text-white transition-colors"
            >
              Log In
            </button>
            <button
              onClick={() => navigate('/login')}
              className="px-5 py-2.5 text-sm font-medium rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white hover:shadow-lg hover:shadow-violet-500/25 transition-all duration-300"
            >
              Get Started
            </button>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32 text-center">
          <div className="animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8">
              <Sparkles className="w-4 h-4 text-violet-400" />
              <span className="text-sm text-slate-300">AI-Powered Ambassador Platform</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
              <span className="text-white">Build. Promote. Grow.</span>
              <br />
              <span className="bg-gradient-to-r from-violet-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent animate-gradient">
                Get Recognized.
              </span>
            </h1>

            <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              Turn Ambassadors into <span className="text-white font-semibold">Top Performers</span> — and{' '}
              <span className="text-cyan-400 font-semibold">Recruiter-Ready Developers</span>. Gamified growth meets
              GitHub intelligence.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => navigate('/login')}
                className="group flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-semibold text-lg hover:shadow-xl hover:shadow-violet-500/25 transition-all duration-300 hover:scale-105"
              >
                Join as Ambassador
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => navigate('/login')}
                className="flex items-center gap-2 px-8 py-4 rounded-2xl glass text-white font-semibold text-lg hover:bg-white/10 hover:scale-105 transition-all duration-300"
              >
                <GithubIcon className="w-5 h-5" />
                Analyze GitHub
              </button>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <s.icon className="w-6 h-6 text-violet-400 mx-auto mb-2" />
                <p className="text-3xl font-bold text-white">{s.value}</p>
                <p className="text-sm text-slate-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Everything You Need to <span className="text-violet-400">Win</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            A complete platform that combines gamified ambassador management with AI-powered GitHub analysis.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f) => (
            <div
              key={f.title}
              className="group p-8 rounded-2xl glass hover:bg-white/[0.08] transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-violet-500/10"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-6`}>
                <f.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{f.title}</h3>
              <p className="text-slate-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* GitHub Analyzer Preview */}
      <section id="analyzer-preview" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
              GitHub Intelligence Engine
            </span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Enter any GitHub username and get recruiter-ready feedback in under 2 minutes.
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          {/* Score Preview */}
          <div className="p-8 rounded-2xl glass text-center">
            <div className="relative inline-block mb-6">
              <svg className="w-36 h-36 transform -rotate-90">
                <circle cx="72" cy="72" r="54" stroke="rgba(255,255,255,0.1)" strokeWidth="8" fill="none" />
                <circle
                  cx="72"
                  cy="72"
                  r="54"
                  stroke="url(#scoreGradient)"
                  strokeWidth="8"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  className="animate-score-fill"
                />
                <defs>
                  <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold text-white">{animatedScore}</span>
                <span className="text-xs text-slate-400">/100</span>
              </div>
            </div>
            <p className="text-lg font-semibold text-white mb-1">Profile Score</p>
            <p className="text-sm text-cyan-400">{scoreCard.label}</p>

            {/* Mini Metrics */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              {[
                { label: 'Repos', val: '85%' },
                { label: 'Activity', val: '72%' },
                { label: 'Quality', val: '90%' },
              ].map((m) => (
                <div key={m.label} className="p-3 rounded-xl bg-white/5">
                  <p className="text-lg font-bold text-white">{m.val}</p>
                  <p className="text-[11px] text-slate-500">{m.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Insights Preview */}
          <div className="p-8 rounded-2xl glass">
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <Brain className="w-5 h-5 text-cyan-400" />
              AI-Powered Insights
            </h3>
            <div className="space-y-4">
              {[
                { icon: '⚠️', text: '3 repos without README — weak impression', color: 'text-amber-400' },
                { icon: '💡', text: 'Pin your 6 best projects for visibility', color: 'text-cyan-400' },
                { icon: '📈', text: 'Improve documentation to boost score by 15%', color: 'text-emerald-400' },
                { icon: '🎯', text: 'Your profile is 78% recruiter-ready', color: 'text-violet-400' },
              ].map((insight, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-white/5">
                  <span className="text-lg">{insight.icon}</span>
                  <p className={`text-sm ${insight.color}`}>{insight.text}</p>
                </div>
              ))}
            </div>
            <button
              onClick={() => navigate('/login')}
              className="mt-6 w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-violet-600/20 to-cyan-600/20 border border-violet-500/30 text-white font-medium text-sm hover:from-violet-600/30 hover:to-cyan-600/30 transition-all"
            >
              Try It Now <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            See It In <span className="text-emerald-400">Action</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            From login to leaderboard — the complete CampusConnect AI experience.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {[
            { step: '01', title: 'Login', desc: 'Sign up as an ambassador or admin', icon: Users, color: 'from-violet-500 to-purple-600' },
            { step: '02', title: 'Analyze', desc: 'Enter your GitHub username for AI insights', icon: GitBranch, color: 'from-cyan-500 to-blue-600' },
            { step: '03', title: 'Complete', desc: 'Finish tasks and earn points', icon: ListTodo, color: 'from-emerald-500 to-green-600' },
            { step: '04', title: 'Climb', desc: 'Rise up the leaderboard', icon: Trophy, color: 'from-amber-500 to-orange-600' },
          ].map((s) => (
            <div key={s.step} className="text-center group">
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                <s.icon className="w-7 h-7 text-white" />
              </div>
              <p className="text-xs text-violet-400 font-bold mb-1">{s.step}</p>
              <h4 className="text-lg font-bold text-white mb-1">{s.title}</h4>
              <p className="text-sm text-slate-500">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <div className="p-12 rounded-3xl bg-gradient-to-r from-violet-600/20 to-cyan-600/20 border border-violet-500/20">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Become a <span className="text-violet-400">Top Performer</span>?
          </h2>
          <p className="text-slate-400 mb-8 max-w-lg mx-auto">
            Join thousands of ambassadors who are building skills, earning recognition, and getting recruiter-ready.
          </p>
          <button
            onClick={() => navigate('/login')}
            className="group flex items-center gap-2 mx-auto px-10 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-semibold text-lg hover:shadow-xl hover:shadow-violet-500/25 transition-all duration-300 hover:scale-105"
          >
            Get Started Free
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-white">CampusConnect AI</span>
          </div>
          <p className="text-sm text-slate-500">
            © 2025 CampusConnect AI. Turn Ambassadors into Top Performers.
          </p>
        </div>
      </footer>
    </div>
  );
}
