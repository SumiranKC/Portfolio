import DataIcon from './DataIcon.jsx'

/**
 * A small section with the full details of one entry (a qualification, a role…) beside a
 * coloured tile showing its icon and `badge` (e.g. the period). `reverse` mirrors the layout
 * so consecutive entries alternate sides. Used by the Education and Experience pages.
 */
export default function DetailSection({ id, eyebrow, title, meta, description, tagsLabel, tags, icon, accent, badge, reverse = false }) {
  return (
    <section className={reverse ? 'detail-section reverse' : 'detail-section'} id={id}>
      <div className={`detail-visual ${accent}`} aria-hidden="true">
        <span className="detail-badge">{badge}</span>
        <DataIcon name={icon} className="detail-icon" strokeWidth={1.25} />
      </div>
      <div className="detail-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        <p className="detail-meta">{meta}</p>
        <p className="detail-description">{description}</p>
        <p className="detail-tags-label">{tagsLabel}</p>
        {/* Subjects / focus areas as tags. */}
        <ul className="tags">{tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
      </div>
    </section>
  )
}
