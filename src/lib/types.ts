export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description?: string;
  image: string;
  href: string;
  tags?: string[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  description: string;
  period: string;
  image?: string;
  href?: string;
}

export interface Tool {
  id: string;
  name: string;
  description: string;
  icon?: string;
  href?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  readTime: string;
  href?: string;
}

export interface SocialLink {
  name: string;
  href: string;
  icon: string;
}
