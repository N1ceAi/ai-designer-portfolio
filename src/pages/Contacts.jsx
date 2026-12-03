import { useState } from 'react'
import { profile, faq } from '../data/content.js'
import Reveal from '../components/Reveal.jsx'
import './Contacts.css'

export default function Contacts() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
    } catch {
      // fallback для браузеров без Clipboard API
      const ta = document.createElement('textarea')
      ta.value = profile.email
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const channels = [
    {
      label: 'Telegram',
      value: profile.telegramHandle,
      href: profile.telegram,
      icon: '✈',
      note: 'Самый быстрый способ — отвечаю в течение дня',
    },
    {
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: '✉',
      note: 'Для брифов, счетов и официальных запросов',
    },
    {
      label: 'Behance',
      value: 'Портфолио',
      href: profile.behance,
      icon: '◈',
      note: 'Расширенные кейсы с деталями процесса',
    },
    {
      label: 'Instagram',
      value: 'Процесс и бэкстейдж',
      href: profile.instagram,
      icon: '◎',
      note: 'Эксперименты, вариации, «до и после»',
    },
  ]

  return (
    <div className="page container">
      <Reveal>
        <span className="eyebrow">Связь</span>
        <h1 className="page-title">
          Давай сделаем <span className="gradient-text">красиво</span>
        </h1>
        <p className="page-lead">
          Опиши задачу в двух-трёх предложениях: что нужно, для кого и когда.
          Отвечу с вариантами и сроком.
        </p>
      </Reveal>

      {/* ---------- Каналы связи ---------- */}
      <div className="channels">
        {channels.map((c, i) => (
          <Reveal key={c.label} delay={i * 80}>
            <a className="channel card" href={c.href} target="_blank" rel="noreferrer">
              <span className="channel__icon">{c.icon}</span>
              <div className="channel__body">
                <span className="channel__label">{c.label}</span>
                <strong>{c.value}</strong>
                <p>{c.note}</p>
              </div>
              <span className="channel__arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </Reveal>
        ))}
      </div>

      {/* ---------- Быстрый контакт ---------- */}
      <Reveal>
        <div className="quick">
          <div className="quick__text">
            <h2>Готов начать?</h2>
            <p>
              Проще всего — письмо. Скопируй адрес или напиши сразу в Telegram:
              {profile.available ? ' сейчас беру новые проекты.' : ' сейчас загружен, но отвечу.'}
            </p>
          </div>

          <div className="quick__actions">
            <button className="btn btn-ghost copy-btn" onClick={copyEmail}>
              {copied ? '✓ Скопировано' : `Скопировать ${profile.email}`}
            </button>
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              Написать письмо
            </a>
          </div>
        </div>
      </Reveal>

      {/* ---------- FAQ ---------- */}
      <section className="section">
        <Reveal>
          <span className="eyebrow">Детали</span>
          <h2 className="section-title">Частые вопросы</h2>
        </Reveal>

        <Reveal delay={80}>
          <div className="faq">
            {faq.map((f) => (
              <details className="faq__item" key={f.q}>
                <summary>
                  {f.q}
                  <span className="faq__icon" aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  )
}
