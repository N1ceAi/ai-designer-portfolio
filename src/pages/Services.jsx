import { Link } from 'react-router-dom'
import { priceList, orderChecklist, terms, profile } from '../data/content.js'
import Reveal from '../components/Reveal.jsx'
import './Services.css'

export default function Services() {
  return (
    <div className="page container">
      {/* ---------- Заголовок ---------- */}
      <Reveal>
        <span className="eyebrow">Прайс</span>
        <h1 className="page-title">
          Инфографика <span className="gradient-text">для карточек товара</span>
        </h1>
        <p className="page-lead">
          Карточки для маркетплейсов и Amazon: обложка, слайды, размерная сетка,
          CTR-тест. Всё, что нужно, чтобы товар заметили в поиске.
        </p>
      </Reveal>

      {/* ---------- Прайс-лист ---------- */}
      <section className="section">
        <Reveal>
          <div className="price-head">
            <h2 className="section-title">Стоимость</h2>
            <span className="price-head__hint">цены в рублях · оплата по предоплате</span>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <ul className="price">
            {priceList.map((item) => (
              <li key={item.n} className="price__row">
                <span className="price__num">{item.n}</span>
                <div className="price__body">
                  <h3>{item.title}</h3>
                  {item.note && <p>{item.note}</p>}
                </div>
                <span className="price__value">{item.price}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* ---------- Что нужно для заказа ---------- */}
      <section className="section">
        <Reveal>
          <span className="eyebrow">Подготовка</span>
          <h2 className="section-title">Что нужно для заказа</h2>
        </Reveal>

        <Reveal delay={60}>
          <ol className="checklist">
            {orderChecklist.map((item, i) => (
              <li key={item.title} className="checklist__item">
                <span className="checklist__num">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      {/* ---------- Условия сотрудничества ---------- */}
      <section className="section">
        <Reveal>
          <span className="eyebrow">Правила</span>
          <h2 className="section-title">Условия сотрудничества</h2>
        </Reveal>

        <div className="terms">
          {terms.map((t, i) => (
            <Reveal key={t.title} delay={Math.min(i * 60, 300)}>
              <article className="term card">
                <span className="term__icon">{t.icon}</span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Нестандартный запрос ---------- */}
      <Reveal>
        <div className="custom">
          <div className="custom__glow" aria-hidden="true" />
          <div className="custom__text">
            <h2>Не нашли нужную услугу?</h2>
            <p>
              Если услуги нет в прайсе или у вас нестандартный запрос — напишите мне.
              Помогу оцифровать запрос и подобрать формат работы под ваш товар.
            </p>
          </div>
          <div className="custom__actions">
            <a
              className="btn btn-primary"
              href={profile.telegram}
              target="_blank"
              rel="noreferrer"
            >
              Написать в Telegram
            </a>
            <Link className="btn btn-ghost" to="/projects">
              Смотреть работы
            </Link>
          </div>
        </div>
      </Reveal>
    </div>
  )
}
