import { minorWorks, projects } from './projects'

/** Only technologies Jerra has confirmed or shipped in a published project. */
export const disciplines = [
  {
    name: 'Arcane Interfaces',
    plain: 'Frontend Development',
    note: 'Building what visitors see and touch. Practised in MoHab, SnapStudy, LabuLoveTreasures, and Rae Angela’s Delectables.',
    technologies: ['React', 'HTML', 'CSS', 'Bootstrap'],
  },
  {
    name: 'Enchantment Engineering',
    plain: 'Backend Development',
    note: 'The unseen workings behind the page. Practised in Enomy Finances and the Used Car Sales Portal.',
    technologies: ['Spring', 'Firebase'],
  },
  {
    name: 'Spoken Spells',
    plain: 'Programming Languages',
    note: 'JavaScript for the web applications, and Java for Enomy Finances and the Used Car Sales Portal.',
    technologies: ['JavaScript', 'Java'],
  },
  {
    name: 'Ancient Knowledge',
    plain: 'Database Management',
    note: 'Keeping records in good order. Practised in Enomy Finances, SnapStudy, and ConVo.',
    technologies: ['MySQL', 'Cloud Firestore'],
  },
  {
    name: 'Automation Magic',
    plain: 'Business Applications & Automation',
    note: 'Business tools on the Microsoft Power Platform.',
    technologies: ['Power Apps', 'Dataverse', 'SharePoint'],
  },
  {
    name: 'The Artisan’s Desk',
    plain: 'Design & Tools',
    note: 'The instruments kept close at hand from first sketch to published work.',
    technologies: ['Figma', 'Git', 'GitHub', 'Vite'],
  },
]

/** Used in every website of the library, so listing them all would say nothing. */
const EVERYWHERE = ['JavaScript', 'HTML', 'CSS']

/** Projects record Firestore under its family name. */
const RECORDED_AS = { 'Cloud Firestore': 'Firebase' }

/** Where a technology was used, read from the library catalogue. */
export function practisedIn(technology) {
  if (EVERYWHERE.includes(technology)) return 'everywhere'
  const recorded = RECORDED_AS[technology] ?? technology
  return [...projects, ...minorWorks].filter(({ technologies }) => technologies.includes(recorded))
}
