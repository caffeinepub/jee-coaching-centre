// Shared TypeScript types matching backend contracts

export type StudentClass = "class11" | "class12" | "dropper";
export type CourseInterest = "jeeMain" | "jeeAdvanced" | "jeeFoundation";
export type ClassMode = "online" | "offline";

export interface InquiryInput {
  fullName: string;
  email: string;
  phone: string;
  class_: StudentClass;
  courseInterest: CourseInterest;
  message: string;
}

export interface Inquiry {
  id: bigint;
  fullName: string;
  email: string;
  phone: string;
  class_: StudentClass;
  courseInterest: CourseInterest;
  message: string;
  submittedAt: bigint;
}

export interface Course {
  id: string;
  title: string;
  mode: ClassMode;
  features: string[];
  price: string;
  description: string;
  badge?: string;
}

export interface Faculty {
  name: string;
  subject: string;
  qualification: string;
  experience: string;
  description: string;
}

export interface Testimonial {
  name: string;
  rank: string;
  year: string;
  quote: string;
  course: string;
}

export interface Stat {
  value: string;
  label: string;
}
