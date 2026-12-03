import {
  Users,
  FileUser,
  Brain,
  BriefcaseBusiness,
  type LucideIcon,
} from "lucide-react";

export type ServiceCategory =
  | "Mentoring"
  | "Professional Profile"
  | "Assessment"
  | "Career Preparation";

export interface Service {
  id: string;
  slug: string;
  title: string;
  description: string;
  price: number;
  category: ServiceCategory;
  duration: string;
  format: string;
  benefits: string[];
  icon: LucideIcon;
  featured: boolean;
  accent: "blue" | "yellow";
}

export const services: Service[] = [
  {
    id: "SRV-001",
    slug: "career-mentoring",
    title: "1-on-1 Career Mentoring",
    description:
      "Get personalized career guidance to discover your direction and build a clear professional roadmap.",
    price: 150_000,
    category: "Mentoring",
    duration: "Personalized session",
    format: "Online",
    benefits: [
      "Personalized career guidance",
      "Career roadmap development",
      "Professional insights",
    ],
    icon: Users,
    featured: true,
    accent: "blue",
  },
  {
    id: "SRV-002",
    slug: "cv-linkedin-review",
    title: "CV & LinkedIn Review",
    description:
      "Improve your professional profile and make a stronger impression on recruiters and potential employers.",
    price: 100_000,
    category: "Professional Profile",
    duration: "Based on review",
    format: "Online",
    benefits: [
      "CV evaluation",
      "LinkedIn profile optimization",
      "Professional branding advice",
    ],
    icon: FileUser,
    featured: true,
    accent: "yellow",
  },
  {
    id: "SRV-003",
    slug: "interest-talent-test",
    title: "Interest & Talent Test",
    description:
      "Explore your interests, identify your strengths, and understand potential career directions.",
    price: 125_000,
    category: "Assessment",
    duration: "Based on assessment",
    format: "Online",
    benefits: [
      "Interest exploration",
      "Strength identification",
      "Career recommendations",
    ],
    icon: Brain,
    featured: false,
    accent: "blue",
  },
  {
    id: "SRV-004",
    slug: "career-preparation",
    title: "Career Preparation",
    description:
      "Build your confidence and prepare yourself for recruitment processes and professional opportunities.",
    price: 200_000,
    category: "Career Preparation",
    duration: "Program-based",
    format: "Online",
    benefits: [
      "Interview preparation",
      "Professional development",
      "Career readiness",
    ],
    icon: BriefcaseBusiness,
    featured: false,
    accent: "yellow",
  },
];

export function formatServicePrice(price: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
}

export const categories = [
  "All Services",
  "Mentoring",
  "Professional Profile",
  "Assessment",
  "Career Preparation",
] as const;
