export const profile = {
  name: 'Fenohery Vincent',
  subtitle: { en: 'Gap Year Student', fr: 'En année de césure' },
  initials: 'FV',
  logo: 'FV.jpg',
  photo: 'me.jpg',
  professions: {
    en: ['Computer Science Student', 'Volunteer English Teacher'],
    fr: ['Étudiant en informatique', 'Enseignant bénévole d’anglais'],
  },
   intro: {
    en: 'I’m from Madagascar, taking a gap year and helping teach English in Cambodia. I’m learning web development through The Odin Project, and my goal is to earn a full scholarship to study Computer Science in the United States.',
    fr: 'Je viens de Madagascar et, pendant mon année de césure, j’aide à enseigner l’anglais au Cambodge. J’apprends le développement web avec The Odin Project, et mon objectif est d’obtenir une bourse complète pour étudier l’informatique aux États-Unis.',
  },
  // Leave empty until public/resume.pdf exists, then write 'resume.pdf'
  resumeFile: '',
}

export const navLinks = [
  { id: 'home', label: { en: 'Home', fr: 'Accueil' } },
  { id: 'about', label: { en: 'About', fr: 'À propos' } },
  { id: 'education', label: { en: 'Education', fr: 'Formation' } },
  { id: 'experience', label: { en: 'Experience', fr: 'Expérience' } },
  { id: 'skills', label: { en: 'Skills', fr: 'Compétences' } },
  { id: 'projects', label: { en: 'Projects', fr: 'Projets' } },
  { id: 'process', label: { en: 'Process', fr: 'Méthode' } },
  { id: 'contact', label: { en: 'Contact', fr: 'Contact' } },
]
