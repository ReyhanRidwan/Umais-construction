/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  category: string;
  beforeUrl: string;
  afterUrl: string;
  gallery: string[];
  challenge: string;
  solution: string;
  duration: string;
  location: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  features: string[];
  iconName: string; // Dynamic icon rendering name
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "Layanan" | "Biaya" | "Waktu" | "Umum";
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  publishedAt: string;
  author: string;
  readTime: string;
  imageUrl: string;
  category: string;
}
