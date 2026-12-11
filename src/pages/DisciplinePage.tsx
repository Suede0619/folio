import { useParams } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { ProjectCard } from '../components/ProjectCard'
import { getDiscipline, projectsByDiscipline } from '../data/projects'
import { usePageMeta } from '../lib/meta'
import NotFound from './NotFound'

export default function DisciplinePage() {
  const { disciplineId } = useParams()
  const meta = getDiscipline(disciplineId ?? '')
  usePageMeta(meta?.name, meta?.tagline)

  if (!meta) return <NotFound />

  const all = projectsByDiscipline(meta.id)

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
        const items = all.filter((p) => p.group === group).sort((a, b) => a.tier - b.tier)
        if (items.length === 0) return null
        return (
          <section className="group-block" key={group}>
            <div className="wrap">
              <Reveal>
                <h2>
                  {group} <span className="count">{items.length}</span>
                </h2>
              </Reveal>
              <div className="card-grid">
                {items.map((project, i) => (
                  <Reveal key={project.slug} delay={(i % 2) * 90}>
                    <ProjectCard project={project} />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )
      })}
    </>
  )
}
