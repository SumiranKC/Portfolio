import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { ArrowUpRight, Asterisk, X } from 'lucide-react'
import {
  getProjectCategories, getProjects, getProjectsByFilter, getProjectsSection,
  getProjectStatusFilters, getProjectYearLabel, getRecentProjects,
} from '../data/portfolioData.js'
import { getIcon } from '../data/icons.js'
import useBodyScrollLock from '../hooks/useBodyScrollLock.js'
import SectionEyebrow from './SectionEyebrow.jsx'
import SectionTitle from './SectionTitle.jsx'

/**
 * Projects heading, project cards and the project details dialog. Cards show each project's
 * completion year (or "Ongoing") and are ordered ongoing first, then completed ones newest first.
 *
 * Work page: every project, with category and Ongoing / Completed filter buttons.
 * Home page: `preview` shows only the most recent few (`preview.count` in portfolio.json) in one
 * row, the specializations as plain text instead of filters, and a "View more" link to the Work page.
 *
 * `contactTo` is where "Discuss a similar project" leads. `linkToPage` (home page) links the heading
 * to the section's own page.
 */
export default function WorkSection({ numbered = false, preview = false, contactTo = '#contact', linkToPage = false }) {
  const [activeFilter, setActiveFilter] = useState(getProjectCategories()[0])
  const [selectedProject, setSelectedProject] = useState(null)
  const navigate = useNavigate()

  const projectsSection = getProjectsSection()
  const { preview: previewCopy } = projectsSection

  // Home: the few most recent projects. Work page: the projects matching the active filter.
  const visibleProjects = useMemo(
    () => (preview ? getRecentProjects(previewCopy.count) : getProjectsByFilter(activeFilter)),
    [activeFilter, preview, previewCopy.count],
  )

  // Stop the page scrolling behind the open project dialog.
  useBodyScrollLock(Boolean(selectedProject))

  // One filter button (category or status); the active one is highlighted.
  const filterButton = (filter) => <button key={filter} className={activeFilter === filter ? 'active' : ''} onClick={() => setActiveFilter(filter)}>{filter}</button>

  return (
    <>
      <section className="work-section section-pad" id="work">
        <div className="section-heading">
          <div><SectionEyebrow section={projectsSection} numbered={numbered} /><SectionTitle lines={projectsSection.heading} to={linkToPage ? projectsSection.pageHref : undefined} /></div>
          <p className="section-intro">{projectsSection.intro}</p>
        </div>
        {/* Home: specializations as plain text. Work page: category + status filters. */}
        {preview ? (
          <div className="specializations">
            <span className="specializations-label">{previewCopy.specializationsLabel}</span>
            <ul>
              {previewCopy.specializations.map((item, index) => (
                <li key={item}>{index > 0 && <Asterisk className="specializations-separator" aria-hidden="true" />}{item}</li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="filters" role="group" aria-label="Filter projects">
            {getProjectCategories().map(filterButton)}
            <span className="filters-divider" aria-hidden="true" />
            {getProjectStatusFilters().map(filterButton)}
          </div>
        )}
        <div className={preview ? 'project-grid recent' : 'project-grid'}>
          {/* One card per project; clicking the tile opens its details dialog. */}
          {visibleProjects.map((project) => {
            const Icon = getIcon(project.icon)
            return (
              <article className={`project-card ${project.accent}`} key={project.id}>
                <button className="project-visual" onClick={() => setSelectedProject(project)} aria-label={`Open ${project.title} project details`}>
                  <span className="project-number">{project.id}</span>
                  <span className={project.completed ? 'project-status' : 'project-status ongoing'}>{getProjectYearLabel(project)}</span>
                  <Icon className="project-icon" strokeWidth={1.25} /><span className="project-open"><ArrowUpRight /></span>
                </button>
                <div className="project-copy">
                  <div className="project-meta"><span>{project.category}</span><span>{project.type}</span></div>
                  <h3>{project.title}</h3><p>{project.summary}</p>
                  <div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </div>
              </article>
            )
          })}
        </div>
        {/* Home only: "Showing 3 of 8" + link to the Work page. */}
        {preview && (
          <div className="work-more">
            <p>{previewCopy.showingLabel} {visibleProjects.length} of {getProjects().length} {projectsSection.countLabel}</p>
            <Link className="more-link" to={projectsSection.pageHref}>{previewCopy.viewMoreLabel} <ArrowUpRight size={18} /></Link>
          </div>
        )}
      </section>

      {/* Project details dialog; clicking the dim background closes it. */}
      {selectedProject && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setSelectedProject(null)}>
          <div className={`project-modal ${selectedProject.accent}`} role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
            <button className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close project details"><X /></button>
            <p>{selectedProject.category} · {selectedProject.id} · {getProjectYearLabel(selectedProject)}</p><h2 id="project-modal-title">{selectedProject.title}</h2><p className="modal-summary">{selectedProject.summary}</p>
            <div className="tags">{selectedProject.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            <div className="modal-note"><strong>{projectsSection.modal.noteTitle}</strong><span>{projectsSection.modal.noteText}</span></div>
            <button className="modal-contact" onClick={() => { setSelectedProject(null); navigate(contactTo) }}>{projectsSection.modal.contactLabel} <ArrowUpRight /></button>
          </div>
        </div>
      )}
    </>
  )
}
