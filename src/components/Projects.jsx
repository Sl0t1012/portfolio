// Para usar una captura real: guarda la imagen en la carpeta /public
// (por ejemplo public/inventory.png) y escribe aquí image: 'inventory.png'
const projects = [
  {
    id: 'inventory',
    name: 'Inventory Manager',
    repo: 'https://github.com/Sl0t1012/inventory-manager',
    tags: ['React', 'Node.js', 'Express', 'PostgreSQL'],
    image: null,
    featured: true,
    bars: [30, 45, 40, 65, 80, 95],
  },
  {
    id: 'parking',
    name: 'Estacionamientos Santiago',
    repo: 'https://github.com/Sl0t1012/estacionamientos-santiago',
    tags: ['Python', 'Pandas', 'SQL', 'Power BI'],
    image: null,
    featured: false,
    bars: [90, 55, 85, 45, 70, 80, 40],
  },
]

function Shot({ project }) {
  if (project.image) {
    return <img src={`${import.meta.env.BASE_URL}${project.image}`} alt={project.name} />
  }
  return (
    <div className="mock">
      <div className="mock__side"><u /><u /><u /><u /><u /></div>
      <div className="mock__main">
        <b>{project.name}</b>
        <div className="mock__bars">
          {project.bars.map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}
        </div>
      </div>
    </div>
  )
}

export default function Projects({ t }) {
  const p = t.projects
  return (
    <section id="proyectos">
      <div className="wrap">
        <div className="label">{p.label}</div>
        <h2 className="projects__title">{p.title[0]}<span className="neon">{p.title[1]}</span></h2>
        <div className="projects">
          {projects.map((project, i) => (
            <article className="proj" key={project.id}>
              <h3>
                {String(i + 1).padStart(2, '0')} / {project.name}
                {project.featured && <span className="badge">{p.featured}</span>}
              </h3>
              <a className="shot" href={project.repo} target="_blank" rel="noopener noreferrer" aria-label={project.name}>
                <Shot project={project} />
              </a>
              <p>{p.items[project.id]}</p>
              <div className="chips">
                {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <a className="repo" href={project.repo} target="_blank" rel="noopener noreferrer">{p.repo}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
