import { BookOpen, ClipboardList, Code, PenTool, RefreshCw } from 'lucide-react'

// Add, remove or change steps here. Numbers update automatically.
export const process = [
  {
    title: { en: 'Learn', fr: 'Apprendre' },
    description: {
      en: 'I study the basics and read documentation.',
      fr: 'J’étudie les bases et je lis la documentation.',
    },
    icon: BookOpen,
  },
  {
    title: { en: 'Plan', fr: 'Planifier' },
    description: {
      en: 'I write down the goal and the sections I need.',
      fr: 'Je note l’objectif et les sections nécessaires.',
    },
    icon: ClipboardList,
  },
  {
    title: { en: 'Design', fr: 'Concevoir' },
    description: {
      en: 'I sketch the layout before writing code.',
      fr: 'Je dessine la mise en page avant de coder.',
    },
    icon: PenTool,
  },
  {
    title: { en: 'Build', fr: 'Construire' },
    description: {
      en: 'I code one small step at a time.',
      fr: 'Je code une petite étape à la fois.',
    },
    icon: Code,
  },
  {
    title: { en: 'Improve', fr: 'Améliorer' },
    description: {
      en: 'I test, fix errors and polish the result.',
      fr: 'Je teste, je corrige et je peaufine.',
    },
    icon: RefreshCw,
  },
]
