import { Link } from 'react-router-dom'
import { skillGroups, softSkills } from '../data/content.js'
import Reveal from '../components/Reveal.jsx'
import './Skills.css'

const process = [
  { n: '01', title: 'Бриф', text: 'Задача, аудитория, носитель, сроки и бюджет. Без этого не начинаю.' },
  { n: '02', title: 'Референсы', text: 'Собираю мудборд и согласовываю направление — чтобы не спорить на финале.' },
  { n: '03', title: 'Генерация', text: 'Промпты, сиды, вариации. 20–30 кадров, из них 3 сильных концепта.' },
  { n: '04', title: 'Доводка', text: 'Ретушь, апскейл, типографика, подготовка файлов под нужный формат.' },
]

export default function Skills() {
  return (
    <div className="page container">
      <Reveal>
        <span className="eyebrow">Компетенции</span>
        <h1 className="page-title">
          Мои <span className="gradient-text">скиллы</span>
        </h1>
        <p className="page-lead">
          Нейросети — половина работы. Вторая половина — вкус, сетка, цвет и умение
          довести файл до состояния «можно в печать».
        </p>
      </Reveal>

      {/* ---------- Группы навыков ---------- */}
      <div className="skills">
        {skillGroups.map((group, gi) => (
          <Reveal key={group.title} delay={gi * 100}>
            <section className="skill-group card">
              <header className="skill-group__head">
                <span className="skill-group__icon">{group.icon}</span>
                <h2>{group.title}</h2>
                <span className="skill-group__count">{group.items.length}</span>
              </header>

              <ul className="skill-list">
                {group.items.map((s) => (
                  <li key={s.name} className="skill">
                    <div className="skill__top">
                      <span className="skill__name">{s.name}</span>
                      <span className="skill__level">{s.level}%</span>
                    </div>
                    <div className="bar">
                      <div className="bar__fill" style={{ '--level': `${s.level}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        ))}
      </div>

      {/* ---------- Софт-скиллы ---------- */}
      <section className="section">
        <Reveal>
          <span className="eyebrow">Кроме софта</span>
          <h2 className="section-title">Что ещё умею</h2>
          <ul className="soft">
            {softSkills.map((s, i) => (
              <li key={s} style={{ '--i': i }}>
                <span className="soft__check">✓</span>
                {s}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* ---------- Процесс ---------- */}
      <section className="section">
        <Reveal>
          <span className="eyebrow">Как я работаю</span>
          <h2 className="section-title">Процесс</h2>
        </Reveal>

        <div className="process">
          {process.map((p, i) => (
            <Reveal key={p.n} delay={i * 80}>
              <div className="process__item">
                <span className="process__num">{p.n}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal>
        <div className="skills__cta">
          <p>Скиллы — это инструмент. Важнее, что получилось в итоге.</p>
          <Link to="/projects" className="btn btn-primary">
            Смотреть работы →
          </Link>
        </div>
      </Reveal>
    </div>
  )
}
