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
  { name: 'HTML', icon: SiHtml5, color: '#e34f26' },
  { name: 'CSS', icon: SiCss, color: '#663399' },
  { name: 'JavaScript', icon: SiJavascript, color: '#d4b400' },
  { name: 'TypeScript', icon: SiTypescript, color: '#3178c6' },
  { name: 'React', icon: SiReact, color: '#149eca' },
  { name: 'Vite', icon: SiVite, color: '#9135ff' },
  { name: 'Git', icon: SiGit, color: '#f05032' },
  { name: 'GitHub', icon: SiGithub, color: 'var(--text)' },
  { name: 'VS Code', icon: Code, color: 'var(--blue)' },
  { name: 'Graphic Design', icon: Palette, color: 'var(--violet)' },
  { name: 'English', icon: Languages, color: 'var(--violet)' },
  { name: 'French', icon: Languages, color: 'var(--blue)' },
]
