export interface Project {
  title: string;
  description: string;
  tags: string[];
  repoUrl?: string;
  liveUrl?: string;
  image?: string;
  featured?: boolean;
}

export interface TimelineItem {
  title: string;
  organization: string;
  period: string;
  description: string;
  type: "work" | "education";
}

export interface RoadmapStep {
  level: string;
  title: string;
  topics: string[];
  progress: number;
  status: "completed" | "in_progress" | "upcoming";
}

export interface ProfileData {
  name: string;
  role: string;
  bio: string;
  location: string;
  email: string;
  githubUsername: string;
  linkedinUrl: string;
  currentFocus: string;
  stack: {
    category: string;
    items: string[];
  }[];
  projects: Project[];
  roadmap: RoadmapStep[];
  timeline: TimelineItem[];
}