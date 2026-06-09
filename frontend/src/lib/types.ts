export interface Category {
  id: string;
  name: string;
  slug: string;
  _count?: { posts: number };
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string | null;
  published: boolean;
  readTime: number;
  createdAt: string;
  updatedAt?: string;
  category: Category;
  categoryId?: string;
  author?: { name: string } | null;
}

export interface Service {
  id: string;
  title: string;
  slug: string;
  description: string;
  icon: string;
  order: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatar?: string | null;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image?: string | null;
  url?: string | null;
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
}

export interface Stat {
  id: string;
  label: string;
  value: number;
  suffix: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  subject?: string | null;
  message: string;
  read: boolean;
  createdAt: string;
}
