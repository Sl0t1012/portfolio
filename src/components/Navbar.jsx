import { useEffect, useState } from 'react'

const sections = [
  ['inicio', 'home'],
  ['sobre', 'about'],
  ['tecnologias', 'tech'],
  ['proyectos', 'projects'],
  ['contacto', 'contact'],
]

export default function Navbar({ t, lang, setLang }) {
  const [active, setActive] = useState('inicio')

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    sections.forEach(([id]) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  return (
    <header className="header">
      <div className="wrap header__inner">
        <a href="#inicio" className="logo">GV<span className="neon">.</span></a>
        <nav className="nav">
          {sections.map(([id, key]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'active' : ''}>
              {t.nav[key]}
            </a>
          ))}
        </nav>
        <button
          className="lang"
          onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
          aria-label="Cambiar idioma / Change language"
        >
          <span className={lang === 'es' ? 'on' : ''}>ES</span> / <span className={lang === 'en' ? 'on' : ''}>EN</span>
        </button>
      </div>
    </header>
  )
}
