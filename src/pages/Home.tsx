import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { ProjectCard } from '../components/ProjectCard'
import { disciplines, projectsByDiscipline, projects } from '../data/projects'
import { usePageMeta } from '../lib/meta'

const stats = [
  { n: '25+', label: 'years in design & code' },
  { n: `${projects.length}`, label: 'documented projects' },
  { n: '30+', label: 'live AI-shipped products' },
  { n: '8', label: 'autonomous agents in production' },
]

export default function Home() {
  usePageMeta()

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="kicker hero-line">
            <span style={{ ['--d' as string]: '0s' }}>
              Stuart Paul · Designer, Developer, AI Consultant
            </span>
          </p>
          <h1 className="display">
            <span className="hero-line">
              <span style={{ ['--d' as string]: '0.08s' }}>Twenty-five years</span>
            </span>
            <span className="hero-line">
              <span style={{ ['--d' as string]: '0.16s' }}>of craft. Now with</span>
            </span>
            <span className="hero-line">
              <span style={{ ['--d' as string]: '0.24s' }}>
                <em>a fleet of agents.</em>
              </span>
            </span>
          </h1>
          <p className="lede">
            I take work from first conversation through research, brand, UI, and code to
            delivery — and I run a production fleet of autonomous AI agents that multiplies
            what one person can ship. One principle holds it together:{' '}
            <strong>accelerate humans with AI, never replace them.</strong>
          </p>
          <div className="stat-row">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 90} className="stat">
                <b>{s.n}</b>
                <span>{s.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {disciplines.map((d) => {
        const featured = projectsByDiscipline(d.id).filter((p) => p.tier === 1)
        const total = projectsByDiscipline(d.id).length
        return (
          <section className="section" key={d.id}>
            <div className="wrap">
              <Reveal className="section-head">
                <div>
                  <p className="kicker">{d.name}</p>
                  <h2 className="display">{d.tagline}</h2>
                </div>
                <Link to={d.path} className="all-link">
                  All {total} projects <span className="arrow">→</span>
                </Link>
              </Reveal>
              <div className="feature-grid">
                {featured.slice(0, d.id === 'ai' ? 3 : 2).map((p, i) => (
                  <Reveal key={p.slug} delay={i * 110}>
                    <ProjectCard project={p} />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )
      })}

      <section className="contact-band">
        <div className="wrap">
          <Reveal>
            <p className="kicker">Available for select engagements</p>
            <h2 className="display">
              Have a problem worth <em>shipping?</em>
            </h2>
            <div className="btn-row">
              <a className="btn" href="mailto:stuart.paul@nrvana.com">
                stuart.paul@nrvana.com
              </a>
              <Link className="btn ghost" to="/about">
                More about me
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
