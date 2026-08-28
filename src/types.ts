export interface DeveloperProfile {
  name: string;
  role: string;
  subtitle: string;
  email: string;
  linkedin: string;
  github: string;
  githubUsername: string;
  phone: string;
  location: string;
  educationSummary: string;
  cgpa: string;
  bio: string;
  careerObjective: string;
  openToWork: boolean;
  avatarUrl: string;
}

export interface GitHubUser {
  login: string;
  id: number;
  avatar_url: string;
  html_url: string;
  name: string;
  company: string | null;
  blog: string;
  location: string;
  bio: string;
  public_repos: number;
  public_gists: number;
  followers: number;
  following: number;
  created_at: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  fork: boolean;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  homepage: string | null;
  topics?: string[];
  default_branch: string;
}

export interface GitHubCommitEvent {
  id: string;
  type: string;
  repo: {
    name: string;
    url: string;
  };
  created_at: string;
  payload: {
    commits?: Array<{
      sha: string;
      message: string;
      url: string;
      distinct: boolean;
    }>;
  };
}

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4; // 0 is empty, 4 is highest
  dayOfWeek: number;
}

export interface GitHubStats {
  totalContributions: number;
  currentStreak: number;
  longestStreak: number;
  totalRepositories: number;
  totalStars: number;
  totalForks: number;
  topLanguages: { name: string; percentage: number; color: string }[];
  busiestMonth: string;
  activeDaysCount: number;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  affiliation?: string;
  date: string;
  category: 'Full Stack' | 'IoT & Hardware' | 'AI & System' | 'Realtime';
  description: string;
  highlights: string[];
  tools: string[];
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
  stars?: number;
  iconName: string;
  architectureDetails?: string;
  metrics?: { label: string; value: string }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: 'Internship' | 'Industrial Training' | 'Academic';
  mode: string;
  highlights: string[];
  skills: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  organizer: string;
  date: string;
  rank?: string;
  badgeType: 'National Finalist' | 'Top 10 Rank' | 'Participant';
  description: string;
  tags: string[];
}

export interface PatentItem {
  id: string;
  title: string;
  date: string;
  status: string;
  description: string;
  keyFeatures: string[];
  tools: string[];
  repoUrl: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  skills: string[];
  credentialId?: string;
}

export interface SkillGroup {
  category: string;
  icon: string;
  skills: {
    name: string;
    level: number; // 1-100
    experience: string;
    featured?: boolean;
  }[];
}
