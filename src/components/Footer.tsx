export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p>© {new Date().getFullYear()} Stuart Paul · Boulder, Colorado · Remote worldwide</p>
        <div className="footer-links">
          <a href="mailto:stuart.paul@nrvana.com">stuart.paul@nrvana.com</a>
          <a href="https://github.com/Suede0619" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://linkedin.com/in/stuartpaul" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="https://spirittree.dev" target="_blank" rel="noreferrer">
            SpiritTree
          </a>
          <a href="https://ai.nrvana.com" target="_blank" rel="noreferrer">
            Nrvana AI
          </a>
        </div>
      </div>
    </footer>
  )
}
