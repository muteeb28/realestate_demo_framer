export interface Property {
  id: string;
  number: string;
  name: string;
  location: string;
  description: string;
  date: string;
  value: string;
  yieldRange: string;
  type: string;
  image: string;
  thumbImage: string;
}

export interface Strategy {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  pillars: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  quote: string;
  rating: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface Stat {
  value: string;
  label: string;
}
