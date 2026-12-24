import { Link } from 'react-router-dom'
import { profile, about, stats } from '../data/content.js'
import Reveal from '../components/Reveal.jsx'
import './About.css'

export default function About() {
  return (
    <div className="page container">
      <Reveal>
        <span className="eyebrow">Кто я</span>
        <h1 className="page-title">
          Визуал, который <span className="gradient-text">решает задачу</span>
        </h1>
        <p className="page-lead">{profile.tagline}</p>
      </Reveal>

      {/* ---------- Био + фото ---------- */}
      <div className="about__grid">
        <Reveal>
          <div className="about__photo">
            <img src={`${import.meta.env.BASE_URL}avatar.jpg`} alt={`${profile.name} — ${profile.role}`} />
            <div className="about__photo-caption">
              <strong>{profile.name}</strong>
              <span>{profile.role} · {profile.location}</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="about__text">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}

            <ul className="about__facts">
              <li>
                <span>Опыт</span>
                <strong>6 лет в дизайне</strong>
              </li>
              <li>
                <span>Направления</span>
                <strong>E-commerce, маркетплейсы, соцсети</strong>
              </li>
              <li>
                <span>Формат</span>
                <strong>Удалённо, проекты и подписка</strong>
              </li>
            </ul>
          </div>
        </Reveal>
      </div>

      {/* ---------- Цифры ---------- */}
      <Reveal>
        <div className="about__stats">
          {stats.map((s) => (
            <div key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </Reveal>

      {/* ---------- Таймлайн ---------- */}
      <section className="section">
        <Reveal>
          <span className="eyebrow">Путь</span>
          <h2 className="section-title">Опыт</h2>
        </Reveal>

        <div className="timeline">
          {about.experience.map((e, i) => (
            <Reveal key={e.title} delay={i * 80}>
              <div className="timeline__item">
                <div className="timeline__dot" />
                <span className="timeline__period">{e.period}</span>
                <h3>{e.title}</h3>
                <p>{e.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Инструменты ---------- */}
      <section className="section">
        <Reveal>
          <span className="eyebrow">Стек</span>
          <h2 className="section-title">Инструменты</h2>
          <ul className="about__tools">
            {about.tools.map((t) => (
              <li key={t} className="tag">
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* ---------- Переход ---------- */}
      <Reveal>
        <div className="about__next">
          <p>Хочешь посмотреть, как это выглядит в работе?</p>
          <div className="about__next-actions">
            <Link to="/skills" className="btn btn-ghost">
              Мои скиллы
            </Link>
            <Link to="/projects" className="btn btn-primary">
              Работы →
            </Link>
          </div>
        </div>
      </Reveal>
    </div>
  )
}
