/**
 * Data-access layer for the portfolio.
 *
 * `portfolio.json` is the single source of truth for every piece of content
 * shown on the site. Components never import the JSON directly — they call the
 * functions below. If the data ever moves (a CMS, an API, a different file),
 * only this module needs to change.
 */
import data from './portfolio.json'

/** Page <title>, meta description and theme colour (also injected into index.html at build time). */
export const getSiteMeta = () => data.site

/** Name, initial, brand label and contact email. */
export const getProfile = () => data.profile

/** Header navigation links and the call-to-action button. */
export const getNavigation = () => data.navigation

/** Title of the page at `href` (e.g. "/work" → "Work"), from the `pages` block, or undefined. */
export const getPageTitle = (href) => data.pages[href.replace(/^\//, '')]?.title

/**
 * Copy for a standalone page (document title and page hero), keyed by page id
 * as listed under `pages` in portfolio.json — e.g. getPage('contact').
 */
export const getPage = (id) => data.pages[id]

/** Hero kicker, headline, intro text and the words around the spinning orbit. */
export const getHero = () => data.hero

/** Phrases shown in the scrolling ticker strip. */
export const getTicker = () => data.ticker

/** Heading copy, filter labels and modal copy for the projects section (without the items). */
export const getProjectsSection = () => {
  const { items: _items, ...section } = data.projects
  return section
}

/** Every project, in display order. */
export const getProjects = () => data.projects.items

/** Filter buttons: the "All" label followed by each project category. */
export const getProjectCategories = () => [data.projects.allCategoryLabel, ...data.projects.categories]


/** Filter buttons for project status: "Ongoing", "Completed". */
export const getProjectStatusFilters = () => [data.projects.statusLabels.ongoing, data.projects.statusLabels.completed]

/** What to show for a project's date: its completion year if completed, otherwise "Ongoing". */
export const getProjectYearLabel = (project) => (
  project.completed ? String(project.completionYear) : data.projects.statusLabels.ongoing
)

/** Ongoing projects first, then completed ones by completion year, newest first (ties keep file order). */
const latestFirst = (projects) => [...projects].sort((a, b) => (
  Number(a.completed) - Number(b.completed) || (b.completionYear ?? 0) - (a.completionYear ?? 0)
))

/**
 * Projects matching a filter button, latest first: "All", a category (e.g. "ML / AI"),
 * or a status ("Ongoing" / "Completed").
 */
export const getProjectsByFilter = (filter) => {
  const { allCategoryLabel, statusLabels, items } = data.projects
  // Pick the projects for the filter, then sort them.
  let matches
  if (filter === allCategoryLabel) matches = items
  else if (filter === statusLabels.ongoing) matches = items.filter((project) => !project.completed)
  else if (filter === statusLabels.completed) matches = items.filter((project) => project.completed)
  else matches = items.filter((project) => project.category === filter)
  return latestFirst(matches)
}

/** The `count` most recent projects (same order as the Work page: ongoing first, then newest). */
export const getRecentProjects = (count) => getProjectsByFilter(data.projects.allCategoryLabel).slice(0, count)

/** About section copy, stamp text and résumé link settings. */
export const getAbout = () => data.about

/** "What I bring" skills list. */
export const getSkills = () => data.skills

/** Experience section copy and the list of roles (most recent first, as ordered in portfolio.json). */
export const getExperience = () => data.experience

/** Education section copy and the list of qualifications (most recent first, as ordered in portfolio.json). */
export const getEducation = () => data.education

/**
 * Certifications section copy and the list of certifications, most recent first.
 * Sorted by `year` here so new entries can be added to portfolio.json in any order;
 * certifications from the same year keep their order from the file.
 */
export const getCertifications = () => ({
  ...data.certifications,
  items: [...data.certifications.items].sort((a, b) => b.year - a.year),
})

/** Contact section copy and contact form labels. */
export const getContact = () => data.contact

/** Footer tagline. */
export const getFooter = () => data.footer

/** Social profiles (GitHub, LinkedIn, X…), shown in the footer and on the Contact page. */
export const getSocials = () => data.socials
