import { Link, useParams } from 'react-router-dom'
import Reveal from '../components/Reveal'
import {
  getDiscipline,
  getProject,
  imagesFor,
  linksFor,
  projectsByDiscipline,
} from '../data/projects'
import { asset, usePageMeta } from '../lib/meta'
import NotFound from './NotFound'

export default function ProjectPage() {
  const { slug } = useParams()
  const project = getProject(slug ?? '')
  usePageMeta(project?.title, project?.hook)

  if (!project) return <NotFound />

  const discipline = getDiscipline(project.discipline)!
  const siblings = projectsByDiscipline(project.discipline)
  const idx = siblings.findIndex((p) => p.slug === project.slug)
  const prev = siblings[(idx - 1 + siblings.length) % siblings.length]
  const next = siblings[(idx + 1) % siblings.length]
  const images = imagesFor(project.slug)
  const links = linksFor(project)

  return (
    <>
      <section className="project-head">
        <div className="wrap">
          <Link to={discipline.path} className="back-link">
            ← {discipline.name}
          </Link>
          <h1 className="display">{project.title}</h1>
          <p className="hook">{project.hook}</p>

          <div className="meta-grid">
            <div className="meta-cell">
              <h5>Role</h5>
              <p>{project.role}</p>
            </div>
            {project.client && (
              <div className="meta-cell">
                <h5>Client</h5>
                <p>{project.client}</p>
              </div>
            )}
            <div className="meta-cell">
              <h5>Stack &amp; tools</h5>
              <p>{project.stack.join(' · ')}</p>
            </div>
            {links.length > 0 && (
              <div className="meta-cell">
                <h5>Links</h5>
                <ul>
                  {links.map((l) => (
                    <li key={l.url}>
                      <a className="text-link" href={l.url} target="_blank" rel="noreferrer">
                        {l.label} ↗
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="wrap">
        <Reveal className="narrative">
          <div>
            <h5>The Problem</h5>
            <p>{project.problem}</p>
          </div>
          <div>
            <h5>The Solution</h5>
            <p>{project.solution}</p>
          </div>
        </Reveal>
      </section>

      {images.length > 0 && (
        <section className="wrap">
          <div className="gallery">
            {images.map((img, i) => (
              <Reveal
                key={img.src}
                delay={(i % 2) * 100}
                className={images.length === 1 || img.w / img.h > 2.2 ? 'wide-holder' : ''}
              >
                <figure className={images.length === 1 || img.w / img.h > 2.2 ? 'wide' : ''}>
                  <img
                    src={asset(img.src)}
                    width={img.w}
                    height={img.h}
                    alt={`${project.title} — sample ${i + 1}`}
                    loading={i === 0 ? 'eager' : 'lazy'}
                  />
                </figure>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <section className="wrap">
        <nav className="project-pager" aria-label="More projects">
          {prev && prev.slug !== project.slug && (
            <Link to={`/work/${prev.discipline}/${prev.slug}`} className="pager-link">
              <small>← Previous</small>
              <strong>{prev.title}</strong>
            </Link>
          )}
          {next && next.slug !== project.slug && (
            <Link to={`/work/${next.discipline}/${next.slug}`} className="pager-link next">
              <small>Next →</small>
              <strong>{next.title}</strong>
            </Link>
          )}
        </nav>
      </section>
    </>
  )
}
