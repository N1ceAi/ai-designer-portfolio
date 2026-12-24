import { Link } from 'react-router-dom'
import { profile } from '../data/content.js'
import './Footer.css'

const socials = [
  { label: 'Telegram', href: profile.telegram },
  { label: 'Behance', href: profile.behance },
  { label: 'Instagram', href: profile.instagram },
  { label: 'GitHub', href: profile.github },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              {profile.name}
            </Link>
            <p className="footer__tag">{profile.role} · {profile.location}</p>
          </div>

          <nav className="footer__nav">
            <Link to="/about">Обо мне</Link>
            <Link to="/skills">Скиллы</Link>
            <Link to="/projects">Работы</Link>
            <Link to="/services">Услуги</Link>
            <Link to="/contacts">Контакты</Link>
          </nav>

          <ul className="footer__socials">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span className="footer__mail">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </span>
          <span className="footer__built">Сделано на React + Vite</span>
        </div>
      </div>
    </footer>
  )
}
