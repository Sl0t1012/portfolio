export default function About({ t }) {
  const { label, title, paragraphs, motto } = t.about
  return (
    <section id="sobre">
      <div className="wrap">
        <div className="label">{label}</div>
        <div className="about">
          <div className="about__col about__big">
            {title[0]}<br /><span className="neon">{title[1]}</span>
          </div>
          <div className="about__col about__mid">
            {paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
          <div className="about__col about__big">
            {motto[0]}<br />{motto[1]}<br /><span className="neon">{motto[2]}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
