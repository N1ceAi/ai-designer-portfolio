import { useEffect, useState } from 'react'
import { projects } from '../data/content.js'
import Reveal from '../components/Reveal.jsx'
import './Projects.css'

// Категории собираются из данных автоматически
const categories = ['Все', ...new Set(projects.map((p) => p.category))]

export default function Projects() {
  const [active, setActive] = useState('Все')
  const [selected, setSelected] = useState(null)
  const [shot, setShot] = useState(0)

  // Открыть проект с первого кадра
  const openProject = (p) => {
    setSelected(p)
    setShot(0)
  }

  // Медиа проекта: видео (если есть) + кадры галереи или одна обложка
  const media = selected
    ? selected.video
      ? [
          { type: 'video', src: selected.video, poster: selected.image },
          ...(selected.images || []).map((src) => ({ type: 'img', src })),
        ]
      : (selected.images && selected.images.length
          ? selected.images
          : [selected.image]
        ).map((src) => ({ type: 'img', src }))
    : []

  const current = media[shot] || media[0]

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
          {projects.length} проектов: нейрофотосессии, нейровидео, арт-серии, брендинг, упаковка и интерфейсы.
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
              onClick={() => openProject(p)}
              tabIndex={0}
              role="button"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  openProject(p)
                }
              }}
              aria-label={`Открыть проект ${p.title}`}
            >
              <div className="work__img">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  style={p.focus ? { objectPosition: p.focus } : undefined}
                />
                <div className="work__overlay">
                  <span className="work__open">Смотреть ↗</span>
                </div>
                <span className="work__year">{p.year}</span>
                {p.video && (
                  <span className="work__video">
                    ▶ Видео{p.duration ? ` · ${p.duration}` : ''}
                  </span>
                )}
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

            <div className={`modal__img ${current?.type === 'video' ? 'is-video' : ''}`}>
              {current?.type === 'video' ? (
                <video
                  key={current.src}
                  className="modal__video"
                  src={current.src}
                  poster={current.poster}
                  controls
                  playsInline
                  preload="metadata"
                />
              ) : (
                <img src={current?.src} alt={selected.title} />
              )}
            </div>

            {media.length > 1 && (
              <div className="modal__thumbs" aria-label="Кадры проекта">
                {media.map((m, i) => (
                  <button
                    key={m.src}
                    type="button"
                    className={`modal__thumb ${i === shot ? 'is-active' : ''}`}
                    onClick={() => setShot(i)}
                    aria-label={m.type === 'video' ? 'Видео' : `Кадр ${i + 1}`}
                  >
                    <img src={m.type === 'video' ? m.poster : m.src} alt="" />
                    {m.type === 'video' && (
                      <span className="modal__thumb-play" aria-hidden="true">▶</span>
                    )}
                  </button>
                ))}
              </div>
            )}

            <div className="modal__body">
              <span className="modal__cat">
                {selected.category} · {selected.year}
                {selected.duration ? ` · ${selected.duration}` : ''}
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
