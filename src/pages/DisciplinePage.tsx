import { useParams } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { CompactRow, ProjectCard } from '../components/ProjectCard'
import { getDiscipline, projectsByDiscipline } from '../data/projects'
import { usePageMeta } from '../lib/meta'
import NotFound from './NotFound'

export default function DisciplinePage() {
  const { disciplineId } = useParams()
  const meta = getDiscipline(disciplineId ?? '')
  usePageMeta(meta?.name, meta?.tagline)

  if (!meta) return <NotFound />

  const all = projectsByDiscipline(meta.id)
  const useTiers = meta.id !== 'product'

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="kicker">{all.length} projects</p>
          <h1 className="display">{meta.name}</h1>
          <p className="intro">{meta.intro}</p>
        </div>
      </section>

      {meta.groups.map((group) => {
        const items = all.filter((p) => p.group === group)
        if (items.length === 0) return null
        const featured = useTiers ? items.filter((p) => p.tier === 1) : []
        const gridItems = useTiers ? items.filter((p) => p.tier === 2) : items
        const compact = useTiers ? items.filter((p) => p.tier === 3) : []
        return (
          <section className="group-block" key={group}>
            <div className="wrap">
              <Reveal>
                <h2>
                  {group} <span className="count">{items.length}</span>
                </h2>
              </Reveal>
              {featured.length > 0 && (
                <div className="feature-grid" style={{ marginBottom: '1.75rem' }}>
                  {featured.map((p, i) => (
                    <Reveal key={p.slug} delay={i * 100}>
                      <ProjectCard project={p} />
                    </Reveal>
                  ))}
                </div>
              )}
              {gridItems.length > 0 && (
                <div className={useTiers ? 'card-grid' : 'card-grid product-grid'}>
                  {gridItems.map((p, i) => (
                    <Reveal key={p.slug} delay={(i % (useTiers ? 3 : 2)) * 90}>
                      <ProjectCard project={p} />
                    </Reveal>
                  ))}
                </div>
              )}
              {compact.length > 0 && (
                <Reveal className="compact-list" >
                  <div style={{ marginTop: gridItems.length + featured.length > 0 ? '1.75rem' : 0 }}>
                    {compact.map((p) => (
                      <CompactRow key={p.slug} project={p} />
                    ))}
                  </div>
                </Reveal>
              )}
            </div>
          </section>
        )
      })}
    </>
  )
}
