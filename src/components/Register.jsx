import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import './Register.css'

function Countdown() {
  const target = new Date('2026-04-10T09:00:00')
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0 })

  useEffect(() => {
    const tick = () => {
      const diff = target - new Date()
      if (diff <= 0) return
      setTime({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="countdown">
      {[['Days', time.d], ['Hours', time.h], ['Mins', time.m], ['Secs', time.s]].map(([label, val]) => (
        <div key={label} className="countdown-unit glass">
          <span className="countdown-val">{String(val).padStart(2, '0')}</span>
          <span className="countdown-label">{label}</span>
        </div>
      ))}
    </div>
  )
}

const perks = ['Free entry to all events', 'Exclusive fest kit', 'Certificate of participation', 'Networking opportunities']

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', college: '', event: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (form.name && form.email) setSubmitted(true)
  }

  return (
    <section id="register" className="register-section">
      <div className="register-bg" />
      <div className="container">
        <div className="register-grid">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="section-label">✦ Register</div>
            <h2 className="section-title">Secure Your <span className="gradient-text">Spot Now</span></h2>
            <p className="section-sub" style={{ marginBottom: 32 }}>
              Registration closes 7 days before the fest. Don't miss out!
            </p>

            <Countdown />

            <ul className="perks-list">
              {perks.map(p => (
                <li key={p}>
                  <CheckCircle2 size={16} color="#10b981" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {submitted ? (
              <div className="success-card glass">
                <div className="success-icon"><CheckCircle2 size={48} color="#10b981" /></div>
                <h3>You're Registered!</h3>
                <p>Check your email for confirmation details. See you at Shiva Fest 2026!</p>
              </div>
            ) : (
              <form className="register-form glass" onSubmit={handleSubmit}>
                <h3>Register for Shiva Fest 2026</h3>
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>College / Institution</label>
                  <input
                    type="text"
                    placeholder="Your college name"
                    value={form.college}
                    onChange={e => setForm({ ...form, college: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Primary Event Interest</label>
                  <select value={form.event} onChange={e => setForm({ ...form, event: e.target.value })}>
                    <option value="">Select an event</option>
                    <option>Bollywood Dance</option>
                    <option>Western Dance</option>
                    <option>Ramp Walk</option>
                    <option>Battle of Bands</option>
                    <option>Nukkad Natak</option>
                    <option>Open Mic</option>
                    <option>Quiz</option>
                    <option>Debate</option>
                    <option>Treasure Hunt</option>
                    <option>On Spot Painting</option>
                    <option>Next Gen Creator</option>
                    <option>Clip Making</option>
                  </select>
                </div>
                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  <span>Complete Registration</span>
                  <ArrowRight size={18} />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
