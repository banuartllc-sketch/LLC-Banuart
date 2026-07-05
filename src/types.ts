export interface Service {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  features: string[];
  iconName: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  year: string;
  location?: string;
  image: string;
  description: string;
  details: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  company?: string;
  phone?: string;
  serviceType: string;
  message: string;
  createdAt: string;
  status: 'new' | 'read' | 'replied';
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
