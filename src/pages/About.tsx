import Reveal from '../components/Reveal'
import { asset, usePageMeta } from '../lib/meta'

const timeline = [
  {
    when: '2025 — now',
    what: 'AI Consultant & Multi-Agent Systems Builder',
    where: 'Nrvana AI · SpiritTree — 8-agent production fleet, 30+ live products',
  },
  {
    when: '2026',
    what: 'Web Developer, UX/UI & Brand Designer',
    where: 'Tergar Retreats — capital campaign site, microsite & donor collateral',
  },
  {
    when: '2025 — now',
    what: 'Chief Design Officer & Co-Founder',
    where: 'The Rumi App (Thrshld Inc.) — brand, iOS design system, TestFlight beta',
  },
  {
    when: '2022 — now',
    what: 'Brand Steward & Web3 Product Designer',
    where: 'RaidGuild — brand system, two live production sites',
  },
  {
    when: '2016 — 2018',
    what: 'UI Designer & Front-End Developer',
    where: 'Savoya / Groundwork — Angular app, control center, WordPress automation',
  },
  {
    when: '2011 — 2012',
    what: 'Visual Designer & Front-End Developer',
    where: 'Serge Media — six startups on a 20-developer agile team',
  },
  {
    when: '2001 — now',
    what: 'Founder & Creative Director',
    where: 'Nrvana Digital — brand, web, and multimedia across dozens of industries',
  },
  {
    when: '1996 — 2001',
    what: 'Art Director & Production Artist',
    where: 'Mightybytes · Brann Blau · LaSalle Partners — Chicago agencies',
  },
]

export default function About() {
  usePageMeta('About', 'Designer-developer hybrid, 25+ years — now building applied AI.')

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="kicker">About</p>
          <h1 className="display">Equal parts maker and manager.</h1>
          <p className="intro">
            I'm Stuart Paul — "Suede" — a designer-developer hybrid in Boulder, Colorado,
            with 25+ years across brand, UX/UI, and front-end engineering, now building at
            the front edge of applied AI.
          </p>
        </div>
      </section>

      <section className="wrap">
        <Reveal className="about-cols">
          <div>
            <p>
              My career runs from Chicago agency print rooms in the nineties, through the
              first two decades of the web, into Web3 design collectives, and now into
              multi-agent AI systems. The through-line has never changed: understand the
              actual problem, then take it from first conversation through research, brand,
              UI, and code to delivery.
            </p>
            <p>
              Today I run an AI consulting practice at Nrvana built on one thesis —{' '}
              <strong>accelerate humans with AI, never replace them</strong> — and operate a
              production fleet of eight autonomous agents (OpenClaw on dedicated hardware,
              orchestrated by a primary agent, Sedim3nt) that has shipped more than thirty
              live full-stack products. I use Claude Code daily as a design, development,
              and project-management partner.
            </p>
            <p>
              University of Chicago, BA Economics. Continuous training ever since — AI and
              agent tooling, front-end, Web3, and every corner of the Adobe suite.
            </p>
          </div>
          <div>
            <ul className="timeline">
              {timeline.map((t) => (
                <li key={t.what}>
                  <span className="when">{t.when}</span>
                  <span>
                    <strong>{t.what}</strong>
                    <span>{t.where}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <section className="contact-band">
        <div className="wrap">
          <Reveal>
            <p className="kicker">Let's work together</p>
            <h2 className="display">
              The résumé has the details. <em>The work has the proof.</em>
            </h2>
            <div className="btn-row">
              <a className="btn" href="mailto:stuart.paul@nrvana.com">
                Email me
              </a>
              <a
                className="btn ghost"
                href={asset('Stuart-Paul-Resume-2026.pdf')}
                target="_blank"
                rel="noreferrer"
              >
                Download résumé (PDF)
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
