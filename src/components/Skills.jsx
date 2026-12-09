import { skillGroups } from '../data/portfolio'

function Skills() {
  return (
    <section id="skills" className="skills-container">
      <h2 className="section-title">
        <span className="title-num">02.</span> Technical &amp; Soft Skills
      </h2>
      <p className="subtitle">A breakdown of technical competencies and toolchains built through projects and coursework.</p>
      <div className="grid">
        {skillGroups.map(({ title, description, skills }) => (
          <article className="card" key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
            <ul className="skills-list">
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Skills
