import { config } from '../config/portfolio.config'

export default function Footer() {
  const { personal } = config
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <span className="footer-logo">{personal.initials}<span className="dot">.</span></span>
          <p>Crafted with passion by {personal.name} &copy; {personal.copyrightYear}</p>
          <div className="footer-socials">
            <a href={personal.github} target="_blank" rel="noreferrer"><i className="fab fa-github" /></a>
            <a href={personal.linkedin} target="_blank" rel="noreferrer"><i className="fab fa-linkedin" /></a>
            <a href={`mailto:${personal.email}`}><i className="fas fa-envelope" /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}
