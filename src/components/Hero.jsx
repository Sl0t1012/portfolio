export default function Hero({ t }) {
  return (
    <div className="wrap hero" id="inicio">
      <div>
        <div className="hero__role">{t.hero.role}</div>
        <h1>Gonzalo<span>Vergara.</span></h1>
        <p>{t.hero.intro}</p>
        <a className="btn" href="#proyectos">{t.hero.cta}</a>
      </div>
      <div className="mark" aria-hidden="true">
        <div className="mark__gv">GV</div>
        <i />
      </div>
    </div>
  )
}
