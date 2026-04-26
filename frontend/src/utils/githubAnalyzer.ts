import { GitHubAnalysis, RepoAnalysis } from '../types';

const GITHUB_API = 'https://api.github.com';

interface GHRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
  updated_at: string;
  created_at: string;
  pushed_at: string;
  fork: boolean;
  size: number;
  has_pages: boolean;
  open_issues_count: number;
  watchers_count: number;
}

interface GHProfile {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  blog: string;
  location: string | null;
  company: string | null;
  hireable: boolean | null;
}

function scoreRepo(repo: GHRepo): number {
  let s = 0;
  if (repo.description) s += 20;
  if (repo.topics && repo.topics.length > 0) s += 15;
  if (!repo.fork) s += 15;
  if (repo.stargazers_count > 0) s += Math.min(20, repo.stargazers_count * 4);
  if (repo.forks_count > 0) s += Math.min(10, repo.forks_count * 3);
  if (repo.size > 100) s += 10;
  if (repo.has_pages) s += 10;
  return Math.min(100, s);
}

function calcRepoQuality(repos: GHRepo[]): number {
  if (repos.length === 0) return 5;

  const originalRepos = repos.filter(r => !r.fork);
  if (originalRepos.length === 0) return 8;

  let score = 0;
  const withDesc = originalRepos.filter(r => r.description).length;
  const withTopics = originalRepos.filter(r => r.topics && r.topics.length > 0).length;
  const totalStars = originalRepos.reduce((a, r) => a + r.stargazers_count, 0);
  const avgStars = totalStars / originalRepos.length;
  const uniqueLanguages = new Set(originalRepos.map(r => r.language).filter(Boolean)).size;

  score += Math.min(8, (withDesc / originalRepos.length) * 8);
  score += Math.min(5, (withTopics / originalRepos.length) * 5);
  score += Math.min(7, avgStars * 1.5);
  score += Math.min(5, uniqueLanguages * 1.5);
  score += Math.min(5, originalRepos.length * 0.5);

  return Math.min(30, Math.max(5, score));
}

function calcActivity(repos: GHRepo[], profile: GHProfile): number {
  if (repos.length === 0) return 3;

  const now = new Date();
  const threeMonthsAgo = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
  const sixMonthsAgo = new Date(now.getTime() - 180 * 24 * 60 * 60 * 1000);

  const recentlyPushed = repos.filter(r => new Date(r.pushed_at) > threeMonthsAgo).length;
  const pushedIn6Months = repos.filter(r => new Date(r.pushed_at) > sixMonthsAgo).length;
  const originalRepos = repos.filter(r => !r.fork);

  let score = 0;
  score += Math.min(10, recentlyPushed * 2);
  score += Math.min(8, pushedIn6Months * 1.2);
  score += Math.min(7, originalRepos.length * 0.8);

  const accountAgeMonths = (now.getTime() - new Date(profile.created_at).getTime()) / (30 * 24 * 60 * 60 * 1000);
  if (accountAgeMonths > 0) {
    const reposPerMonth = repos.length / accountAgeMonths;
    if (reposPerMonth > 0.5) score += Math.min(5, reposPerMonth * 3);
  }

  return Math.min(25, Math.max(3, score));
}

function calcReadability(profile: GHProfile, repos: GHRepo[]): number {
  let score = 0;

  if (profile.bio) score += 5;
  if (profile.name) score += 3;
  if (profile.blog) score += 3;
  if (profile.location) score += 2;
  if (profile.company) score += 2;

  const originalRepos = repos.filter(r => !r.fork);
  if (originalRepos.length > 0) {
    const withDesc = originalRepos.filter(r => r.description).length;
    score += Math.min(5, (withDesc / originalRepos.length) * 5);
  }

  return Math.min(20, Math.max(3, score));
}

function calcPopularity(profile: GHProfile, repos: GHRepo[]): number {
  let score = 0;

  score += Math.min(5, profile.followers * 0.5);
  score += Math.min(2, profile.following * 0.1);

  const totalStars = repos.reduce((a, r) => a + r.stargazers_count, 0);
  const totalForks = repos.reduce((a, r) => a + r.forks_count, 0);

  score += Math.min(5, totalStars * 0.5);
  score += Math.min(3, totalForks * 0.3);

  return Math.min(15, Math.max(2, score));
}

function calcConsistency(repos: GHRepo[], profile: GHProfile): number {
  const now = new Date();
  const accountAge = now.getTime() - new Date(profile.created_at).getTime();
  const accountAgeMonths = accountAge / (30 * 24 * 60 * 60 * 1000);

  if (accountAgeMonths < 1) return 3;

  let score = 0;

  const recentRepos = repos.filter(r => {
    const pushDate = new Date(r.pushed_at);
    return (now.getTime() - pushDate.getTime()) < 30 * 24 * 60 * 60 * 1000;
  });
  score += Math.min(4, recentRepos.length * 1.5);

  if (repos.length > 0) {
    const activeRatio = repos.filter(r => {
      const pushDate = new Date(r.pushed_at);
      return (now.getTime() - pushDate.getTime()) < 180 * 24 * 60 * 60 * 1000;
    }).length / repos.length;
    score += activeRatio * 4;
  }

  if (accountAgeMonths > 6 && repos.length > 5) {
    score += 2;
  }

  return Math.min(10, Math.max(2, score));
}

function generateInsights(profile: GHProfile, repos: GHRepo[]): string[] {
  const insights: string[] = [];
  const originalRepos = repos.filter(r => !r.fork);

  if (!profile.bio) {
    insights.push('Your profile is missing a bio — recruiters look at this first');
  }

  const noDescRepos = originalRepos.filter(r => !r.description).length;
  if (noDescRepos > 0) {
    insights.push(`${noDescRepos} of your repos lack descriptions — this looks unprofessional`);
  }

  const noTopicsRepos = originalRepos.filter(r => !r.topics || r.topics.length === 0).length;
  if (noTopicsRepos > originalRepos.length * 0.5) {
    insights.push('Most repos have no topics — makes discoverability harder');
  }

  const forkRatio = repos.length > 0 ? repos.filter(r => r.fork).length / repos.length : 0;
  if (forkRatio > 0.6) {
    insights.push(`${Math.round(forkRatio * 100)}% of your repos are forks — show more original work`);
  }

  const staleRepos = repos.filter(r => {
    const d = new Date(r.pushed_at);
    return (Date.now() - d.getTime()) > 365 * 24 * 60 * 60 * 1000;
  }).length;
  if (staleRepos > 3) {
    insights.push(`${staleRepos} repos haven't been touched in over a year — consider archiving`);
  }

  const languages = new Set(repos.map(r => r.language).filter(Boolean));
  if (languages.size === 1) {
    insights.push('Only 1 language detected — diversify to show versatility');
  }

  if (profile.followers < 5) {
    insights.push('Low follower count — engage more with the community');
  }

  if (originalRepos.length < 3) {
    insights.push('Very few original repos — build more projects to stand out');
  }

  if (!profile.blog && !profile.company) {
    insights.push('Missing website/company info — add credibility to your profile');
  }

  return insights.slice(0, 6);
}

function generateSuggestions(profile: GHProfile, repos: GHRepo[]): string[] {
  const suggestions: string[] = [];

  if (!profile.bio) {
    suggestions.push('Add a compelling bio to your GitHub profile');
  }

  const noDescRepos = repos.filter(r => !r.fork && !r.description);
  if (noDescRepos.length > 0) {
    suggestions.push(`Add descriptions to your ${noDescRepos.length} unlabeled repos`);
  }

  const bestRepos = repos.filter(r => !r.fork).sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 6);
  if (bestRepos.length > 0) {
    suggestions.push('Pin your 6 best projects on your profile');
  }

  if (profile.followers < 10) {
    suggestions.push('Follow developers and contribute to projects to grow your network');
  }

  const languages = new Set(repos.map(r => r.language).filter(Boolean));
  if (languages.size < 3) {
    suggestions.push('Explore new languages and frameworks to diversify your skills');
  }

  suggestions.push('Add comprehensive README.md to your top repos');

  if (!profile.blog) {
    suggestions.push('Add your portfolio/blog URL to your GitHub profile');
  }

  const staleRepos = repos.filter(r => {
    const d = new Date(r.pushed_at);
    return (Date.now() - d.getTime()) > 365 * 24 * 60 * 60 * 1000;
  });
  if (staleRepos.length > 2) {
    suggestions.push(`Archive ${staleRepos.length} inactive repos to keep your profile clean`);
  }

  suggestions.push('Star and contribute to open-source projects you admire');

  return suggestions.slice(0, 8);
}

function analyzeRepos(repos: GHRepo[]): RepoAnalysis[] {
  return repos
    .filter(r => !r.fork)
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 10)
    .map(r => ({
      name: r.name,
      url: r.html_url,
      language: r.language,
      stars: r.stargazers_count,
      forks: r.forks_count,
      score: scoreRepo(r),
      hasDescription: !!r.description,
      lastUpdated: r.pushed_at,
    }));
}

function generateAISummary(
  score: number,
  profile: GHProfile,
  repos: GHRepo[],
  insights: string[],
): { summary: string; title: string; emoji: string; topActions: { action: string; impact: string; difficulty: 'easy' | 'medium' | 'hard' }[]; beforeAfter: { area: string; current: string; improved: string; boost: number }[]; weeklyPotential: number } {
  const originalRepos = repos.filter(r => !r.fork);
  const noDescCount = originalRepos.filter(r => !r.description).length;
  const noBio = !profile.bio;
  const lowFollowers = profile.followers < 10;
  const staleCount = repos.filter(r => (Date.now() - new Date(r.pushed_at).getTime()) > 180 * 24 * 60 * 60 * 1000).length;
  const languages = new Set(repos.map(r => r.language).filter(Boolean));
  const totalStars = repos.reduce((a, r) => a + r.stargazers_count, 0);

  let summary: string;
  let title: string;
  let emoji: string;

  if (score >= 85) {
    summary = `Outstanding GitHub presence, ${profile.name || profile.login}! Your profile is ${score}% recruiter-ready. With ${originalRepos.length} original repositories, ${totalStars} total stars, and consistent activity across ${languages.size} languages, you're in the top tier. Recruiters will be impressed by the quality and breadth of your work. Minor polish on documentation and pinned repos could push you to 95+.`;
    title = 'Elite Developer Profile';
    emoji = '🏆';
  } else if (score >= 70) {
    summary = `Strong GitHub profile, ${profile.name || profile.login}! You're ${score}% recruiter-ready with solid fundamentals. Your ${originalRepos.length} original projects and ${languages.size} languages show versatility. To break into the elite tier, focus on: ${noDescCount > 0 ? `adding descriptions to ${noDescCount} repos` : 'building a flagship project'}${noBio ? ', writing a compelling bio' : ''}${lowFollowers ? ', and growing your network' : ''}. You're close to standing out — just needs polishing.`;
    title = 'Strong Profile — Needs Polishing';
    emoji = '🚀';
  } else if (score >= 50) {
    summary = `Your GitHub has potential, ${profile.name || profile.login}, but currently sits at ${score}% recruiter-readiness. The foundation is there with ${repos.length} repositories, but recruiters will notice gaps: ${noDescCount > 0 ? `${noDescCount} repos lack descriptions` : 'poor documentation'}${staleCount > 3 ? `, ${staleCount} stale repos dragging you down` : ''}${noBio ? ', and no bio to introduce yourself' : ''}. The good news? Most of these fixes take under 30 minutes and can boost your score by 20+ points.`;
    title = 'Good Potential — Needs Work';
    emoji = '💪';
  } else if (score >= 30) {
    summary = `Your GitHub needs significant improvement, ${profile.name || profile.login}. At ${score}% recruiter-readiness, your profile won't stand out in a competitive job market. Key issues: ${originalRepos.length === 0 ? 'zero original repositories' : `only ${originalRepos.length} original repos`}${noBio ? ', no bio set' : ''}${insights.length > 2 ? ', and multiple quality gaps' : ''}. But don't worry — every expert was once a beginner. Focus on the top 3 actions below and you could reach 60%+ within 2 weeks.`;
    title = 'Early Stage — Room to Grow';
    emoji = '🌱';
  } else {
    summary = `Hey ${profile.name || profile.login}, your GitHub journey is just beginning at ${score}% recruiter-readiness. That's perfectly fine — everyone starts somewhere! The most impactful first steps: create 2-3 polished projects with great READMEs, write a bio, and start contributing regularly. Even 1 hour a day can transform your profile in a month. Start with the easy wins below!`;
    title = 'Getting Started — Build Your Foundation';
    emoji = '🆕';
  }

  const topActions: { action: string; impact: string; difficulty: 'easy' | 'medium' | 'hard' }[] = [];

  if (noBio) topActions.push({ action: 'Add a professional bio to your GitHub profile', impact: '+5-8 points', difficulty: 'easy' });
  if (noDescCount > 0) topActions.push({ action: `Add descriptions to your ${Math.min(noDescCount, 5)} most visible repos`, impact: '+4-7 points', difficulty: 'easy' });
  if (!profile.blog) topActions.push({ action: 'Link your portfolio or blog to your profile', impact: '+3-5 points', difficulty: 'easy' });
  if (originalRepos.length < 5) topActions.push({ action: 'Create and ship 2-3 original projects', impact: '+8-15 points', difficulty: 'medium' });
  if (staleCount > 3) topActions.push({ action: `Archive ${staleCount} inactive repos to clean your profile`, impact: '+2-4 points', difficulty: 'easy' });
  if (languages.size < 3) topActions.push({ action: 'Build projects in a new language to show range', impact: '+3-6 points', difficulty: 'medium' });
  if (totalStars === 0) topActions.push({ action: 'Promote your best project to earn your first stars', impact: '+5-8 points', difficulty: 'hard' });
  if (lowFollowers) topActions.push({ action: 'Engage with 10+ developer communities on GitHub', impact: '+2-4 points', difficulty: 'medium' });
  topActions.push({ action: 'Pin your 6 best repositories on your profile', impact: '+3-5 points', difficulty: 'easy' });
  topActions.push({ action: 'Add comprehensive README.md with badges and screenshots', impact: '+4-6 points', difficulty: 'medium' });

  const beforeAfter: { area: string; current: string; improved: string; boost: number }[] = [];

  const descRatio = originalRepos.length > 0 ? originalRepos.filter(r => r.description).length / originalRepos.length : 0;
  if (descRatio < 0.8) {
    beforeAfter.push({ area: 'Repo Quality', current: `${Math.round(descRatio * 100)}% repos have descriptions`, improved: '100% repos with rich descriptions & topics', boost: Math.round((1 - descRatio) * 15) });
  }

  const activeRatio = repos.length > 0 ? repos.filter(r => (Date.now() - new Date(r.pushed_at).getTime()) < 90 * 24 * 60 * 60 * 1000).length / repos.length : 0;
  if (activeRatio < 0.6) {
    beforeAfter.push({ area: 'Activity', current: `${Math.round(activeRatio * 100)}% repos active (90 days)`, improved: '80%+ repos with recent commits', boost: Math.round((0.8 - activeRatio) * 20) });
  }

  if (!profile.bio || !profile.blog) {
    const missingFields = [!profile.bio && 'bio', !profile.blog && 'website'].filter(Boolean);
    beforeAfter.push({ area: 'Profile Completeness', current: `Missing: ${missingFields.join(', ')}`, improved: 'Complete profile with bio, links, and location', boost: 8 });
  }

  if (originalRepos.length < 5) {
    beforeAfter.push({ area: 'Portfolio Depth', current: `${originalRepos.length} original repos`, improved: '6+ polished, well-documented projects', boost: 12 });
  }

  const weeklyPotential = topActions.filter(a => a.difficulty === 'easy').length * 3 + topActions.filter(a => a.difficulty === 'medium').length * 2;

  return { summary, title, emoji, topActions: topActions.slice(0, 6), beforeAfter: beforeAfter.slice(0, 4), weeklyPotential };
}

export async function analyzeGitHub(username: string): Promise<GitHubAnalysis> {
  const [profileRes, reposRes] = await Promise.all([
    fetch(`${GITHUB_API}/users/${username}`, {
      headers: { 'Accept': 'application/vnd.github.v3+json' },
    }),
    fetch(`${GITHUB_API}/users/${username}/repos?per_page=100&sort=updated`, {
      headers: { 'Accept': 'application/vnd.github.v3+json' },
    }),
  ]);

  if (!profileRes.ok) {
    if (profileRes.status === 404) throw new Error(`User "${username}" not found on GitHub`);
    if (profileRes.status === 403) throw new Error('GitHub API rate limit exceeded. Please try again in a few minutes.');
    throw new Error('Failed to fetch GitHub profile');
  }

  const profile: GHProfile = await profileRes.json();
  const repos: GHRepo[] = reposRes.ok ? await reposRes.json() : [];

  const repoQuality = calcRepoQuality(repos);
  const activity = calcActivity(repos, profile);
  const readability = calcReadability(profile, repos);
  const popularity = calcPopularity(profile, repos);
  const consistency = calcConsistency(repos, profile);

  const totalScore = Math.round(repoQuality + activity + readability + popularity + consistency);
  const recruiterReady = Math.min(100, Math.round(totalScore * 1.0));
  const insights = generateInsights(profile, repos);
  const ai = generateAISummary(totalScore, profile, repos, insights);

  return {
    username: profile.login,
    displayName: profile.name || profile.login,
    avatarUrl: profile.avatar_url,
    bio: profile.bio || 'No bio available',
    publicRepos: profile.public_repos,
    followers: profile.followers,
    score: totalScore,
    repoQuality: Math.round(repoQuality),
    activity: Math.round(activity),
    readability: Math.round(readability),
    popularity: Math.round(popularity),
    consistency: Math.round(consistency),
    insights,
    suggestions: generateSuggestions(profile, repos),
    repoAnalysis: analyzeRepos(repos),
    recruiterReady,
    aiSummary: ai.summary,
    aiTitle: ai.title,
    aiEmoji: ai.emoji,
    topActions: ai.topActions,
    beforeAfter: ai.beforeAfter,
    weeklyPotential: ai.weeklyPotential,
  };
}
