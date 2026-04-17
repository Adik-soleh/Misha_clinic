export interface SkinProblem {
  id: string;
  title: string;
  titleId: string;
  icon: string;
  description: string;
  longDescription: string;
  beforeAfter: BeforeAfterCase[];
  treatments: Treatment[];
}

export interface BeforeAfterCase {
  id: string;
  caption: string;
  before: string;
  after: string;
}

export interface Treatment {
  id: string;
  name: string;
  description: string;
  duration: string;
  price: number;
  priceDisplay: string;
  benefits: string[];
  image?: string;
}

export interface Doctor {
  id: string;
  name: string;
  title: string;
  specialization: string;
  image: string;
  schedule: DaySchedule[];
  bio: string;
}

export interface DaySchedule {
  day: string;
  dayId: string;
  slots: string[];
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  publishedAt: string;
  readTime: number;
  image: string;
  tags: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  age: number;
  treatment: string;
  rating: number;
  comment: string;
  before?: string;
  after?: string;
}
