import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Cpu, Music, Trophy, Globe } from 'lucide-react'
import './About.css'

function Counter({ target, suffix = '' }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = target / 60
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target])

  return <span ref={ref}>{count}{suffix}</span>
}

const pillars = [
  { icon: <Music size={24} />, title: 'Cultural Performances', desc: 'Classical, folk, Bollywood, and western dance performances lighting up the stage.' },
  { icon: <Trophy size={24} />, title: 'Competitions', desc: '20+ formal and informal events across dance, art, music, and creative challenges.' },
  { icon: <Cpu size={24} />, title: 'Creative Events', desc: 'On Spot Painting, Clip Making, Next Gen Creator, and more for the creative minds.' },
  { icon: <Globe size={24} />, title: 'Star Night', desc: 'A mystery celebrity performance on Day 2 — the biggest surprise of Shiva Fest 2026.' },
]

const stats = [
  { value: 2000, suffix: '+', label: 'Participants' },
  { value: 21, suffix: '+', label: 'Events' },
  { value: 2, suffix: '', label: 'Days' },
  { value: 1, suffix: ' Star', label: 'Night' },
]

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="about-grid">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="section-label">✦ About Shiva Fest</div>
            <h2 className="section-title">The Biggest Stage<br />for <span className="gradient-text">Young Talent</span></h2>
            <p className="section-sub">
              Shiva Fest 2026 is our college's flagship annual festival — a two-day extravaganza
              where tradition meets culture, and creativity meets celebration. A platform for
              students to showcase their talent across dance, music, art, and more.
            </p>

            <div className="about-stats">
              {stats.map((s, i) => (
                <div key={i} className="about-stat">
                  <div className="stat-value gradient-text">
                    <Counter target={s.value} suffix={s.suffix} />
                  </div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="pillars-grid"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {pillars.map((p, i) => (
              <motion.div
                key={i}
                className="pillar-card glass"
                whileHover={{ y: -6, borderColor: 'rgba(124,58,237,0.4)' }}
                transition={{ duration: 0.2 }}
              >
                <div className="pillar-icon">{p.icon}</div>
                <h4>{p.title}</h4>
                <p>{p.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
