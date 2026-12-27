export default function Contact({ t }) {
  const c = t.contact
  return (
    <section className="contact" id="contacto">
      <div className="wrap contact__inner">
        <div>
          <div className="label contact__label">{c.label}</div>
          <h2>{c.title}</h2>
        </div>
        <p>{c.text}</p>
        <a className="btn" href="mailto:gnzaver@gmail.com">{c.cta}</a>
        <div className="soc">
          <a href="https://github.com/Sl0t1012" target="_blank" rel="noopener noreferrer" aria-label="GitHub">Gh</a>
          <a href="https://www.linkedin.com/in/gonzalovergara-cl/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">in</a>
        </div>
      </div>
    </section>
  )
}
