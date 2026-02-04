
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  imageUrl: string;
}

export interface Project {
  id: string;
  title: string;
  category: 'Residential' | 'Commercial' | 'Industrial';
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  content: string;
  stars: number;
}
