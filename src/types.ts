export interface Project {
  id: string;
  name: string;
  description: string;
  features: string[];
  techStack: string[];
  githubLink: string;
  liveLink?: string;
  imageUrl?: string;
  dateCreated: string;
}

export interface Skill {
  name: string;
  level: number; // 0 to 100
  category: 'languages' | 'frameworks' | 'databases' | 'tools' | 'soft_skills';
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  dateSent: string;
}
