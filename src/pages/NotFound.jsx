import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="page container" style={{ textAlign: 'center', paddingTop: 120 }}>
      <h1 style={{ fontSize: 'clamp(64px, 14vw, 140px)', letterSpacing: '-0.05em' }}>
        <span className="gradient-text">404</span>
      </h1>
      <p className="page-lead" style={{ margin: '0 auto 32px' }}>
        Такой страницы нет. Зато есть портфолио.
      </p>
      <Link to="/" className="btn btn-primary">
        На главную
      </Link>
    </div>
  )
}
