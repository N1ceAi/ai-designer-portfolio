import { Link } from 'react-router-dom'
import { profile, stats, services, projects, about } from '../data/content.js'
import Reveal from '../components/Reveal.jsx'
import './Home.css'

const featured = projects.slice(0, 3)

export default function Home() {
  return (
    <div className="page home">
      {/* ================= HERO ================= */}
      <section className="hero container">
        <div className="hero__content">
          <div className="hero__status">
            <span className={`dot ${profile.available ? 'is-on' : ''}`} />
            {profile.available ? 'Открыт к новым проектам' : 'Сейчас в работе'}
          </div>

          <h1 className="hero__title">
            Привет, я {profile.name.split(' ')[0]} —<br />
            <span className="gradient-text">{profile.role}</span>
          </h1>

          <p className="hero__lead">{profile.tagline}</p>

          <div className="hero__actions">
            <Link to="/projects" className="btn btn-primary">
              Смотреть работы
              <span aria-hidden="true">→</span>
            </Link>
            <Link to="/contacts" className="btn btn-ghost">
              Обсудить проект
            </Link>
          </div>

          <ul className="hero__stats">
            {stats.map((s) => (
              <li key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="orb orb--1" />
          <div className="orb orb--2" />
          <div className="hero__frame">
            <img src={`${import.meta.env.BASE_URL}avatar.jpg`} alt="" />
            <div className="hero__frame-glow" />
          </div>
          <div className="hero__badge hero__badge--top">
            <span>✦</span> Midjourney / Flux
          </div>
          <div className="hero__badge hero__badge--bottom">
            <span>◈</span> 120+ проектов
          </div>
        </div>
      </section>

      {/* ================= БЕГУЩАЯ СТРОКА ИНСТРУМЕНТОВ ================= */}
      <section className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...about.tools, ...about.tools].map((t, i) => (
            <span className="marquee__item" key={i}>
              {t} <i>✦</i>
            </span>
          ))}
        </div>
      </section>

      {/* ================= УСЛУГИ ================= */}
      <section className="section container">
        <Reveal>
          <div className="section-head">
            <div>
              <span className="eyebrow">Что я делаю</span>
              <h2 className="section-title">Услуги</h2>
            </div>
            <Link to="/services" className="link-arrow">
              Полный прайс и условия <span aria-hidden="true">→</span>
            </Link>
          </div>
        </Reveal>

        <div className="services">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 90}>
              <Link to="/services" className="service card">
                <span className="service__num">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="service__price">{s.price}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= ИЗБРАННЫЕ РАБОТЫ ================= */}
      <section className="section container">
        <Reveal>
          <div className="section-head">
            <div>
              <span className="eyebrow">Портфолио</span>
              <h2 className="section-title">Избранные работы</h2>
            </div>
            <Link to="/projects" className="link-arrow">
              Все проекты <span aria-hidden="true">→</span>
            </Link>
          </div>
        </Reveal>

        <div className="featured">
          {featured.map((p, i) => (
            <Reveal key={p.id} delay={i * 90}>
              <Link to="/projects" className="featured__card">
                <div className="featured__img">
                  <img src={p.image} alt={p.title} loading="lazy" />
                  <span className="featured__cat">{p.category}</span>
                </div>
                <div className="featured__body">
                  <h3>{p.title}</h3>
                  <span>{p.year}</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="container">
        <Reveal>
          <div className="cta">
            <div className="cta__glow" aria-hidden="true" />
            <h2>Есть задача на визуал?</h2>
            <p>Расскажи идею — пришлю 2–3 концепта в течение пары дней.</p>
            <div className="cta__actions">
              <a href={`mailto:${profile.email}`} className="btn btn-primary">
                Написать на почту
              </a>
              <a
                href={profile.telegram}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                Telegram {profile.telegramHandle}
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
