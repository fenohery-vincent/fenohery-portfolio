import { Code, Languages, Palette } from 'lucide-react'
import {
  SiCss,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiReact,
  SiTypescript,
  SiVite,
} from '@icons-pack/react-simple-icons'

// Add or remove skills here
export const skills = [
  { name: { en: 'HTML', fr: 'HTML' }, icon: SiHtml5, color: '#e34f26' },
  { name: { en: 'CSS', fr: 'CSS' }, icon: SiCss, color: '#663399' },
  { name: { en: 'JavaScript', fr: 'JavaScript' }, icon: SiJavascript, color: '#d4b400' },
  { name: { en: 'TypeScript', fr: 'TypeScript' }, icon: SiTypescript, color: '#3178c6' },
  { name: { en: 'React', fr: 'React' }, icon: SiReact, color: '#149eca' },
  { name: { en: 'Vite', fr: 'Vite' }, icon: SiVite, color: '#9135ff' },
  { name: { en: 'Git', fr: 'Git' }, icon: SiGit, color: '#f05032' },
  { name: { en: 'GitHub', fr: 'GitHub' }, icon: SiGithub, color: 'var(--text)' },
  { name: { en: 'VS Code', fr: 'VS Code' }, icon: Code, color: 'var(--blue)' },
  { name: { en: 'Graphic Design', fr: 'Design graphique' }, icon: Palette, color: 'var(--violet)' },
  { name: { en: 'English', fr: 'Anglais' }, icon: Languages, color: 'var(--violet)' },
  { name: { en: 'French', fr: 'Français' }, icon: Languages, color: 'var(--blue)' },
]
