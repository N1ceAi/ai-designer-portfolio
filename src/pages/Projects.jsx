import { useEffect, useState } from 'react'
import { projects } from '../data/content.js'
import Reveal from '../components/Reveal.jsx'
import './Projects.css'

// Категории собираются из данных автоматически
const categories = ['Все', ...new Set(projects.map((p) => p.category))]

export default function Projects() {
  const [active, setActive] = useState('Все')
  const [selected, setSelected] = useState(null)

  const visible =
    active === 'Все' ? projects : projects.filter((p) => p.category === active)

  // Закрытие модалки по Escape + блокировка скролла
  useEffect(() => {
    if (!selected) return

    const onKey = (e) => e.key === 'Escape' && setSelected(null)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [selected])

  return (
    <div className="page container">
      <Reveal>
        <span className="eyebrow">Портфолио</span>
        <h1 className="page-title">
          Избранные <span className="gradient-text">работы</span>
        </h1>
        <p className="page-lead">
          {projects.length} проекта: арт-серии, брендинг, упаковка и интерфейсы.
          Нажми на карточку, чтобы посмотреть детали.
        </p>
      </Reveal>

      {/* ---------- Фильтры ---------- */}
      <Reveal delay={60}>
        <div className="filters">
          {categories.map((c) => (
            <button
              key={c}
              className={`filter ${active === c ? 'is-active' : ''}`}
              onClick={() => setActive(c)}
            >
              {c}
              <span>
                {c === 'Все'
                  ? projects.length
                  : projects.filter((p) => p.category === c).length}
              </span>
            </button>
          ))}
        </div>
      </Reveal>

      {/* ---------- Сетка ---------- */}
      <div className="grid">
        {visible.map((p, i) => (
          <Reveal key={p.id} delay={Math.min(i * 70, 280)}>
            <article
              className="work"
              onClick={() => setSelected(p)}
              tabIndex={0}
              role="button"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setSelected(p)
                }
              }}
              aria-label={`Открыть проект ${p.title}`}
            >
              <div className="work__img">
                <img src={p.image} alt={p.title} loading="lazy" />
                <div className="work__overlay">
                  <span className="work__open">Смотреть ↗</span>
                </div>
                <span className="work__year">{p.year}</span>
              </div>

              <div className="work__body">
                <div className="work__head">
                  <h2>{p.title}</h2>
                  <span className="work__cat">{p.category}</span>
                </div>
                <p>{p.description}</p>
                <ul className="work__tags">
                  {p.tags.map((t) => (
                    <li key={t} className="tag">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* ---------- Модалка ---------- */}
      {selected && (
        <div className="modal" onClick={() => setSelected(null)}>
          <div
            className="modal__box"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
          >
            <button
              className="modal__close"
              onClick={() => setSelected(null)}
              aria-label="Закрыть"
            >
              ✕
            </button>

            <div className="modal__img">
              <img src={selected.image} alt={selected.title} />
            </div>

            <div className="modal__body">
              <span className="modal__cat">
                {selected.category} · {selected.year}
              </span>
              <h2>{selected.title}</h2>
              <p>{selected.description}</p>
              <ul className="work__tags">
                {selected.tags.map((t) => (
                  <li key={t} className="tag">
                    {t}
                  </li>
                ))}
              </ul>
              {selected.link && selected.link !== '#' && (
                <a
                  className="btn btn-ghost modal__link"
                  href={selected.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  Открыть оригинал ↗
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
