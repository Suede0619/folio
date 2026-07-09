import { Link } from 'react-router-dom'
import { usePageMeta } from '../lib/meta'

export default function NotFound() {
  usePageMeta('Not found')
  return (
    <section className="page-head" style={{ minHeight: '50vh' }}>
      <div className="wrap">
        <p className="kicker">404</p>
        <h1 className="display">This page wandered off.</h1>
        <p className="intro" style={{ marginTop: '1rem' }}>
          <Link className="text-link" to="/">
            Back to the portfolio →
          </Link>
        </p>
      </div>
    </section>
  )
}
