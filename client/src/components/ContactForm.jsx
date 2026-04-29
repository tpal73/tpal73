import { useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import styles from './ContactForm.module.css'

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async e => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill in all required fields.')
      return
    }
    setLoading(true)
    try {
      await axios.post('/api/contact', form)
      toast.success('Message sent successfully! Taraknath will get back to you.')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      toast.error('Failed to send message. Please email directly.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <div className={styles.tag}>Send a Direct Message</div>
        <h3 className={styles.title}>Write to Taraknath</h3>
        <p className={styles.sub}>Your message goes directly to his inbox. All fields marked * are required.</p>
      </div>
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.row}>
          <div className={styles.field}>
            <label className={styles.label}>Full Name *</label>
            <input className={styles.input} type="text" name="name" value={form.name} onChange={handleChange} placeholder="Your full name" required />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Email Address *</label>
            <input className={styles.input} type="email" name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" required />
          </div>
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Subject</label>
          <input className={styles.input} type="text" name="subject" value={form.subject} onChange={handleChange} placeholder="Research collaboration, enquiry, etc." />
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Message *</label>
          <textarea className={styles.textarea} name="message" value={form.message} onChange={handleChange} placeholder="Write your message here..." rows={6} required />
        </div>
        <button className={styles.submit} type="submit" disabled={loading}>
          {loading ? 'Sending...' : '→ Send Message'}
        </button>
      </form>
    </div>
  )
}
