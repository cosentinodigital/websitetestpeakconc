
import React from 'react';
import { Service, Project, Testimonial } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Foundations & Footings',
    description: 'Rock-solid structural foundations for residential and commercial builds. We ensure precision alignment and load-bearing integrity in the Waterloo region.',
    icon: 'Ruler',
    imageUrl: 'https://images.unsplash.com/photo-1517089534706-33c241f29f7d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    title: 'Architectural Walls',
    description: 'Expertly formed concrete walls that combine structural strength with aesthetic finishing. Specialized in retaining and decorative walls.',
    icon: 'Building2',
    imageUrl: 'https://images.unsplash.com/photo-1590644365607-1c5a519a7a37?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    title: 'Commercial Slabs',
    description: 'High-performance flatwork for warehouses, retail spaces, and industrial facilities. Durable, level, and built for heavy traffic.',
    icon: 'Factory',
    imageUrl: 'https://images.unsplash.com/photo-1541976590-713941681591?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '4',
    title: 'Residential Concrete',
    description: 'Custom driveways, patios, and pool decks. We bring high-end concrete craftsmanship to your home projects in Ontario.',
    icon: 'Home',
    imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800'
  }
];

export const PROJECTS: Project[] = [
  { id: 'p1', title: 'Waterloo Industrial Park', category: 'Industrial', imageUrl: 'https://picsum.photos/seed/p1/600/400' },
  { id: 'p2', title: 'Marsland Dr. Commercial Hub', category: 'Commercial', imageUrl: 'https://picsum.photos/seed/p2/600/400' },
  { id: 'p3', title: 'Kitchener Residential Foundation', category: 'Residential', imageUrl: 'https://picsum.photos/seed/p3/600/400' },
  { id: 'p4', title: 'Cambridge Logistics Center', category: 'Industrial', imageUrl: 'https://picsum.photos/seed/p4/600/400' },
  { id: 'p5', title: 'Modern Estate Wall', category: 'Residential', imageUrl: 'https://picsum.photos/seed/p5/600/400' },
  { id: 'p6', title: 'Regional Tech Plaza', category: 'Commercial', imageUrl: 'https://picsum.photos/seed/p6/600/400' },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    author: 'Nikki Sylejmani',
    role: 'Homeowner',
    content: "Great experience from start to finish! The team was professional, efficient, and easy to work with. Highly recommend their services.",
    stars: 5
  },
  {
    id: 't2',
    author: 'Arbresha Shala',
    role: 'Property Developer',
    content: "Reliable, quick and great service. Peak Concrete is the answer to all your concrete needs",
    stars: 5
  },
  {
    id: 't3',
    author: 'Kristina',
    role: 'Client',
    content: "Great service and incredible work!",
    stars: 5
  }
];
