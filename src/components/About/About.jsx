import React from 'react'
import styles from './About.module.css'

export default function About(){
  return (
    <section className={styles.about + ' card'} data-aos="fade-up">
      <h3>About Me</h3>
      <p>I am <strong>Surjith Jayakumar</strong> — 19 years old, 2nd Year BTech (CSE Core) at SRM Kattankulathur. Intern at Futureinters. I build web apps, small games and constantly learn new tech.</p>
      <a
        href="/Surjith_J_Resume.pdf"
        download="Surjith_J_Resume.pdf"
        className="btn"
      >
        📄 Download Resume
      </a>

      <div className={styles.grid}>
        <div><strong>Location</strong><p className="small">Kattankulathur, India</p></div>
        <div><strong>Education</strong><p className="small">SRM — CSE</p></div>
        <div><strong>Workshops</strong><p className="small">PowerBI</p></div>
        <div><strong>Certifications</strong><p className="small">Java (Udemy), C++ (Udemy), Modern AI (Cisco)</p></div>
      </div>
    </section>
  )
}
