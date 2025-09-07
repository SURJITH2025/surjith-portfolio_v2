import React from 'react'
import styles from './Timeline.module.css'

const events = [
  {date:'2025', title:'Internship - Futureinters', desc:'Working as Web Dev intern.'},
  {date:'2025', title:'PowerBI Workshop', desc:'Attended PowerBI workshop.'},
  {date:'2024', title:'Modern AI Certification', desc:'Completed Cisco Modern AI course.'},
  {date:'2023', title:'Hackathons', desc:'Participated in multiple hackathons.'}
]

export default function Timeline(){
  return (
    <section className={styles.timeline + ' card'} data-aos="fade-up">
      <h3>Journey & Achievements</h3>
      <div className={styles.list}>
        {events.map((e,i)=>(
          <div className={styles.item} key={i}>
            <div className={styles.dot} aria-hidden></div>
            <div className={styles.body}>
              <div className={styles.date}>{e.date}</div>
              <div className={styles.title}>{e.title}</div>
              <div className="small">{e.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
