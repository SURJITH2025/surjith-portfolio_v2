import React from 'react'
import styles from './Projects.module.css'

const projects = [
  {title:'Billing Website', desc:'Full-stack billing app.', tech:'JS, Node, MongoDB', repo:'https://github.com/SURJITH2025', demo:''},
  {title:'Ad Website', desc:'Ad listing & CRUD features.', tech:'HTML, CSS, JS', repo:'https://github.com/SURJITH2025', demo:''},
  {title:'Small Games', desc:'Collection of small JS games.', tech:'JS, Canvas', repo:'https://github.com/SURJITH2025', demo:''},
]

export default function Projects(){
  return (
    <section id="projects" className={styles.projects + ' card'} data-aos="fade-up">
      <h3>Projects</h3>
      <div className={styles.grid}>
        {projects.map(p=>(
          <div className={styles.card} key={p.title} role="article">
            <div className={styles.header}>
              <h4>{p.title}</h4>
              <div className={styles.tags}><span className="small">{p.tech}</span></div>
            </div>
            <p className="small">{p.desc}</p>
            <div className={styles.actions}>
              {p.demo ? <a className={styles.btn} href={p.demo} target="_blank" rel="noreferrer">Live Demo</a> : <button className={styles.btnDisabled} disabled>Live Demo</button>}
              <a className={styles.link} href={p.repo} target="_blank" rel="noreferrer">View Code</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
