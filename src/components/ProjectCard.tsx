import { Link } from 'react-router-dom'
import { imagesFor, type Project } from '../data/projects'
import { asset } from '../lib/meta'

export function ProjectCard({ project, eager = false }: { project: Project; eager?: boolean }) {
  const img = imagesFor(project.slug)[0]
  // match the media box to the image's own ratio (clamped) so key art never crops
  const ratio = img ? Math.min(Math.max(img.w / img.h, 1.3), 1.91) : 1.6
  return (
    <Link to={`/work/${project.discipline}/${project.slug}`} className="card">
      <div className="card-media" style={{ aspectRatio: `var(--card-preview-ratio, ${ratio})` }}>
        {img && (
          <img
            src={asset(img.src)}
            width={img.w}
            height={img.h}
            alt={`${project.title} — preview`}
            loading={eager ? 'eager' : 'lazy'}
          />
        )}
      </div>
      <div className="card-body">
        <span className="card-meta">
          {project.group}
          {project.client ? ` · ${project.client.split('—')[0].trim()}` : ''}
        </span>
        <h3>{project.title}</h3>
        <p className="hook">{project.hook}</p>
        <span className="card-cta">
          View project <span className="arrow">→</span>
        </span>
      </div>
    </Link>
  )
}

export function CompactRow({ project }: { project: Project }) {
  const img = imagesFor(project.slug)[0]
  return (
    <Link to={`/work/${project.discipline}/${project.slug}`} className="compact-row">
      <span className="thumb">
        {img && (
          <img src={asset(img.src)} alt="" width={img.w} height={img.h} loading="lazy" />
        )}
      </span>
      <span>
        <h4>{project.title}</h4>
        <p>{project.hook}</p>
      </span>
      <span className="arrow" aria-hidden>
        →
      </span>
    </Link>
  )
}
