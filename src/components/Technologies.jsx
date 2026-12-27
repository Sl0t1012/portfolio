import { technologies } from '../data/technologies'

export default function Technologies({ t }) {
  return (
    <section id="tecnologias">
      <div className="wrap">
        <div className="label">{t.tech.label}</div>
        <div className="tech">
          {technologies.map((tech) => (
            <div key={tech.name}>
              <span
                className="tech__icon"
                style={{
                  background: tech.bg,
                  color: tech.color,
                  border: tech.border ? `2px solid ${tech.border}` : undefined,
                  borderRadius: tech.round ? '50%' : undefined,
                }}
              >
                {tech.short}
              </span>
              {tech.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
