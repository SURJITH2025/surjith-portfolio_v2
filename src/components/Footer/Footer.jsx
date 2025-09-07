import React from 'react'
import styles from './Footer.module.css'

export default function Footer(){
  return (
    <footer className={styles.footer}>
      <div>Made with ❤️ by Surjith • <a href="https://github.com/SURJITH2025" target="_blank" rel="noreferrer">GitHub</a></div>
      <div className="small">Dark-first • React + Vite • Deploy to Vercel/Netlify</div>
    </footer>
  )
}
