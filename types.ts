import { LucideIcon } from 'lucide-react';

export interface Objective {
  title: string;
  meta: string;
  strategy: string;
  icon: LucideIcon;
}

export interface ContentPillar {
  title: string;
  subtitle: string;
  concept: string;
  items: string[];
  color: string;
}

export interface Campaign {
  title: string;
  objective: string;
  creative: string;
  segmentation: string;
  schedule?: string;
  cta: string;
}

export interface WeeklyTask {
  day: string;
  category: 'Engajamento' | 'Produto' | 'Promoção' | 'Social' | 'Hard Sell' | 'Institucional';
  description: string;
}

export interface NavItem {
  id: string;
  label: string;
}