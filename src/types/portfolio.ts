export interface Project {
  title: string;
  description: string;
  tags: string[];
  repoUrl: string;
  liveUrl?: string;
  featured?: boolean;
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
  timeline: TimelineItem[];
}

export interface TimelineItem {
  title: string;
  organization: string;
  period: string;
  description: string;
  type: "work" | "education";
}

// Dentro de ProfileData, adicione:
// timeline: TimelineItem[];