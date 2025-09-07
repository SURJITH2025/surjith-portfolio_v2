import React, {useState} from 'react'
import styles from './Contact.module.css'

export default function Contact(){
  const [form, setForm] = useState({name:'', email:'', message:''})
  const [status, setStatus] = useState(null)

  const submit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      // Replace with your backend endpoint later
      setStatus('sent (mock)')
    } catch (err) {
      setStatus('error')
    }
  }

  return (
    <section className={styles.contact + ' card'} data-aos="fade-up">
      <h3>Contact</h3>
      <p className="small">Want to collaborate? Drop a message — form is ready to wire to backend.</p>
      <form onSubmit={submit} className={styles.form} aria-label="Contact form">
        <input aria-label="Your name" required placeholder="Your name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
        <input aria-label="Email" required type="email" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
        <textarea aria-label="Message" required placeholder="Message" value={form.message} onChange={e=>setForm({...form, message:e.target.value})} />
        <div className={styles.row}>
          <button type="submit">Send Message</button>
          <div className="small">{status || ''}</div>
        </div>
      </form>
    </section>
  )
}
