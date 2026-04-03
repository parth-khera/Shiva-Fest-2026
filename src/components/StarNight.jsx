import { motion } from 'framer-motion'
import { Star, Lock, Music } from 'lucide-react'
import './StarNight.css'

const floatingStars = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  size: Math.random() * 14 + 6,
  x: Math.random() * 100,
  y: Math.random() * 100,
  delay: Math.random() * 3,
  duration: Math.random() * 3 + 3,
}))

export default function StarNight() {
  return (
    <section id="starnight" className="starnight-section">
      {floatingStars.map(s => (
        <motion.div
          key={s.id}
          className="floating-star"
          style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.size, height: s.size }}
          animate={{ opacity: [0.1, 0.8, 0.1], scale: [0.8, 1.2, 0.8] }}
          transition={{ duration: s.duration, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      <div className="starnight-glow glow1" />
      <div className="starnight-glow glow2" />

      <div className="container starnight-content">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="starnight-inner"
        >
          <div className="section-label" style={{ justifyContent: 'center' }}>
            <Star size={14} fill="currentColor" /> Star Night — April 11, 2026
          </div>

          <h2 className="starnight-title">
            The Stage is Set.<br />
            <span className="starnight-gradient">The Star is a Secret.</span>
          </h2>

          <p className="starnight-desc">
            On the night of April 11, Shiva Fest 2026 closes with a live celebrity performance.
            Who is it? That's for us to know and you to find out — on the night itself.
          </p>

          <div className="mystery-card glass">
            <div className="mystery-icon-wrap">
              <motion.div
                className="mystery-ring"
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              />
              <div className="mystery-icon">
                <Lock size={32} />
              </div>
            </div>
            <div className="mystery-text">
              <h3>Identity: <span className="mystery-label">CLASSIFIED</span></h3>
              <p>The star will be revealed only on the night of April 11, 2026. Stay tuned to our social media for hints.</p>
            </div>
            <div className="mystery-badges">
              <span className="mystery-badge"><Music size={12} /> Live Performance</span>
              <span className="mystery-badge"><Star size={12} fill="currentColor" /> Celebrity Guest</span>
              <span className="mystery-badge"><Lock size={12} /> Surprise Reveal</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
