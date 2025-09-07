import React from 'react'
import styles from './Skills.module.css'

const skills = [
  {name:'Java', level:80},
  {name:'C / C++', level:75},
  {name:'Python', level:70},
  {name:'JavaScript', level:65},
  {name:'React (learning)', level:45},
  {name:'PowerBI', level:40},
]

export default function Skills(){
  return (
    <section className={styles.skills + ' card'} data-aos="fade-up">
      <h3>Skills</h3>
      <p className="small">Languages, frameworks and tools. Levels are indicative — keep learning!</p>
      <div className={styles.grid}>
        {skills.map(s=>(
          <div key={s.name} className={styles.skillCard} role="article" aria-label={s.name}>
            <div className={styles.title}>
              <div className={styles.icon}>{s.name[0]}</div>
              <div><strong>{s.name}</strong><p className="small">{s.level}%</p></div>
            </div>
            <div className={styles.bar}><div className={styles.fill} style={{width: s.level + '%'}}/></div>
          </div>
        ))}
      </div>
    </section>
  )
}
