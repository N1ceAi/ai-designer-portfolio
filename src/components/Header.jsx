import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { profile } from '../data/content.js'
import './Header.css'

const links = [
  { to: '/', label: 'Главная' },
  { to: '/about', label: 'Обо мне' },
  { to: '/skills', label: 'Скиллы' },
  { to: '/projects', label: 'Работы' },
  { to: '/services', label: 'Услуги' },
  { to: '/contacts', label: 'Контакты' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  // Закрываем меню при смене страницы
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // Блокируем скролл body, когда открыто мобильное меню
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // Подсветка хедера после прокрутки
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="header__inner container">
        <Link to="/" className="logo" aria-label="На главную">
          <span className="logo__mark">A</span>
          <span className="logo__text">
            {profile.name}
            <em>{profile.role}</em>
          </span>
        </Link>

        <nav className={`nav ${open ? 'is-open' : ''}`}>
          <ul className="nav__list">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  className={({ isActive }) =>
                    `nav__link ${isActive ? 'is-active' : ''}`
                  }
                  end={l.to === '/'}
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <a className="nav__cta btn btn-primary" href={`mailto:${profile.email}`}>
            Написать
          </a>
        </nav>

        <button
          className={`burger ${open ? 'is-open' : ''}`}
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={open}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
