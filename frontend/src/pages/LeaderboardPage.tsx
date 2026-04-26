import { useState } from 'react';
import {
  Trophy,
  Flame,
  Search,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
} from 'lucide-react';
import { leaderboard, currentUser } from '../data/mockData';

export default function LeaderboardPage() {
  const [search, setSearch] = useState('');

  const filtered = leaderboard.filter(e =>
    e.name.toLowerCase().includes(search.toLowerCase()) ||
    e.college.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex-1 min-h-screen bg-surface-950">
      <div className="p-6 lg:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white mb-1 flex items-center gap-3">
              <Trophy className="w-8 h-8 text-amber-400" />
              Leaderboard
            </h1>
            <p className="text-slate-400">Compete with ambassadors worldwide.</p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or college..."
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all"
            />
          </div>
        </div>

        {/* Top 3 Podium */}
        <div className="grid grid-cols-3 gap-4 mb-8 max-w-2xl mx-auto">
          {/* 2nd Place */}
          <div className="flex flex-col items-center pt-8 hover:scale-105 transition-all duration-300 cursor-default">
            <div className="relative mb-3">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-slate-300 to-slate-500 flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-slate-500/30">
                {leaderboard[1]?.name.charAt(0)}
              </div>
              <span className="absolute -top-2 -right-2 text-lg">🥈</span>
            </div>
            <p className="text-sm font-bold text-white text-center">{leaderboard[1]?.name}</p>
            <p className="text-xs text-slate-500">{leaderboard[1]?.college}</p>
            <p className="text-sm font-bold text-slate-300 mt-1">{leaderboard[1]?.points.toLocaleString()} pts</p>
            <div className="w-full h-24 bg-gradient-to-t from-slate-500/20 to-transparent rounded-t-xl mt-3 transition-all duration-300" />
          </div>

          {/* 1st Place */}
          <div className="flex flex-col items-center hover:scale-105 transition-all duration-300 cursor-default">
            <div className="relative mb-3">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white text-2xl font-bold animate-pulse-glow shadow-xl shadow-amber-500/30">
                {leaderboard[0]?.name.charAt(0)}
              </div>
              <span className="absolute -top-3 -right-3 text-2xl">🥇</span>
            </div>
            <p className="text-sm font-bold text-white text-center">{leaderboard[0]?.name}</p>
            <p className="text-xs text-slate-500">{leaderboard[0]?.college}</p>
            <p className="text-sm font-bold text-amber-400 mt-1">{leaderboard[0]?.points.toLocaleString()} pts</p>
            <div className="w-full h-32 bg-gradient-to-t from-amber-500/20 to-transparent rounded-t-xl mt-3 transition-all duration-300" />
          </div>

          {/* 3rd Place */}
          <div className="flex flex-col items-center pt-12 hover:scale-105 transition-all duration-300 cursor-default">
            <div className="relative mb-3">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-400 to-amber-600 flex items-center justify-center text-white text-lg font-bold">
                {leaderboard[2]?.name.charAt(0)}
              </div>
              <span className="absolute -top-2 -right-2 text-lg">🥉</span>
            </div>
            <p className="text-sm font-bold text-white text-center">{leaderboard[2]?.name}</p>
            <p className="text-xs text-slate-500">{leaderboard[2]?.college}</p>
            <p className="text-sm font-bold text-orange-400 mt-1">{leaderboard[2]?.points.toLocaleString()} pts</p>
            <div className="w-full h-20 bg-gradient-to-t from-orange-500/20 to-transparent rounded-t-xl mt-3" />
          </div>
        </div>

        {/* Full Leaderboard Table */}
        <div className="rounded-2xl glass overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider p-4 w-16">Rank</th>
                  <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider p-4">Ambassador</th>
                  <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider p-4 hidden sm:table-cell">College</th>
                  <th className="text-right text-xs font-medium text-slate-500 uppercase tracking-wider p-4">Points</th>
                  <th className="text-center text-xs font-medium text-slate-500 uppercase tracking-wider p-4">Streak</th>
                  <th className="text-center text-xs font-medium text-slate-500 uppercase tracking-wider p-4">Badges</th>
                  <th className="text-center text-xs font-medium text-slate-500 uppercase tracking-wider p-4 w-16">Trend</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((entry) => (
                  <tr
                    key={entry.userId}
                    className={`border-b border-white/5 transition-all duration-200 hover:scale-[1.005] ${
                      entry.userId === currentUser.id
                        ? 'bg-violet-500/10 border-l-2 border-l-violet-500'
                        : 'hover:bg-white/5'
                    }`}
                  >
                    <td className="p-4">
                      <span className={`text-lg font-bold ${
                        entry.rank === 1 ? 'text-amber-400' :
                        entry.rank === 2 ? 'text-slate-300' :
                        entry.rank === 3 ? 'text-orange-400' : 'text-slate-600'
                      }`}>
                        {entry.rank}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                          entry.userId === currentUser.id
                            ? 'bg-gradient-to-br from-violet-500 to-cyan-500'
                            : 'bg-gradient-to-br from-violet-500 to-pink-500'
                        }`}>
                          {entry.name.charAt(0)}
                        </div>
                        <div>
                          <p className={`text-sm font-medium ${
                            entry.userId === currentUser.id ? 'text-violet-300' : 'text-white'
                          }`}>
                            {entry.name}
                            {entry.userId === currentUser.id && (
                              <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-300">You</span>
                            )}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 hidden sm:table-cell">
                      <p className="text-sm text-slate-400">{entry.college}</p>
                    </td>
                    <td className="p-4 text-right">
                      <span className="text-sm font-bold text-white">{entry.points.toLocaleString()}</span>
                    </td>
                    <td className="p-4 text-center">
                      <span className="text-sm text-orange-400 flex items-center justify-center gap-1">
                        <Flame className="w-4 h-4" />
                        {entry.streak}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <span className="text-sm text-slate-400">{entry.badges}</span>
                    </td>
                    <td className="p-4 text-center">
                      {entry.change === 'up' && <ArrowUpRight className="w-5 h-5 text-emerald-400 mx-auto" />}
                      {entry.change === 'down' && <ArrowDownRight className="w-5 h-5 text-red-400 mx-auto" />}
                      {entry.change === 'same' && <Minus className="w-5 h-5 text-slate-600 mx-auto" />}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Your Position Card */}
        <div className="mt-6 p-5 rounded-2xl bg-gradient-to-r from-violet-600/10 to-cyan-600/10 border border-violet-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Your Position</p>
              <p className="text-2xl font-bold text-white">
                #{currentUser.rank} <span className="text-sm text-slate-400 font-normal">of {leaderboard.length} ambassadors</span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-400">Points to Next Rank</p>
              <p className="text-2xl font-bold text-violet-400">
                {(leaderboard[currentUser.rank - 2]?.points - currentUser.points).toLocaleString()} pts
              </p>
            </div>
          </div>
          <div className="mt-4 w-full h-3 rounded-full bg-white/10">
            <div
              className="h-3 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-1000"
              style={{ width: `${(currentUser.points / leaderboard[0].points) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
