import React, { useState, useEffect } from 'react';
import { Typewriter } from "react-simple-typewriter";
import styles from './Hero.module.css';

// Rotating profile images
const images = [
  '/assets/Surjith2025.jpg',
  '/assets/SurjithUK2025.jpg'
];

export default function Hero() {
  const [currentImg, setCurrentImg] = useState(0);
  const [fade, setFade] = useState(true);

  // Switch image every 4 seconds with fade
  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false); // fade out
      setTimeout(() => {
        setCurrentImg(prev => (prev + 1) % images.length);
        setFade(true); // fade in
      }, 500); // fade duration
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className={styles.hero + ' card'} data-aos="fade-up">

      {/* Left Column */}
      <div className={styles.left}>
        <h1>Hi — I'm <span className={styles.name}>Surjith</span></h1>
        <Typewriter
          words={[
            "CSE • SRM Kattankulathur",
            "Web Developer",
            "Intern @ Futureinters",
            "Java • C/C++ • Python • JS"
          ]}
          loop={true}
          cursor
          cursorStyle="|"
          typeSpeed={40}
          deleteSpeed={30}
          delaySpeed={1000}
          className={styles.typed}
        />

        <p className="small" style={{marginTop:12}}>
          I build web apps, small games, and creative tools. Completed certifications in Java (Udemy),
          C++ (Udemy), Modern AI (Cisco). Participated in hackathons and PowerBI workshop.
        </p>

        <div className={styles.ctaRow}>
          {/* View Resume */}
          <a
            className={styles.ctaOutline}
            href="/Surjith_J_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Resume
          </a>

          {/* Download Resume */}
          <a
            className={styles.cta}
            href="/Surjith_J_Resume.pdf"
            download
          >
            Download Resume
          </a>

          <a className={styles.ctaOutline} href="#projects">View Projects</a>
        </div>
      </div>

      {/* Right Column */}
      <div className={styles.right}>
        <div className={styles.cardAvatar}>
          <img
            src={images[currentImg]}
            alt="Surjith"
            className={`${styles.rotating} ${fade ? styles.fadeIn : styles.fadeOut}`}
          />
        </div>
        <div className={styles.meta}>
          <p className="small">Email</p>
          <p><a href="mailto:jksurjith@gmail.com">jksurjith@gmail.com</a></p>
          <p className="small">Internship</p>
          <p>Futureinters — Web Dev Intern</p>
        </div>
      </div>
    </section>
  );
}
