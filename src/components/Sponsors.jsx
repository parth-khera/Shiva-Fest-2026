import { motion } from 'framer-motion'
import './Sponsors.css'

const tiers = [
  {
    name: 'Title Sponsor',
    color: '#f59e0b',
    sponsors: ['TechCorp Global', 'InnovateLabs'],
  },
  {
    name: 'Gold Sponsors',
    color: '#a78bfa',
    sponsors: ['CloudNine', 'DevStudio', 'ByteForge'],
  },
  {
    name: 'Silver Sponsors',
    color: '#06b6d4',
    sponsors: ['StartupHub', 'CodeCraft', 'DataPulse', 'NexGen'],
  },
]

export default function Sponsors() {
  return (
    <section id="sponsors" className="sponsors-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-label">✦ Sponsors</div>
          <h2 className="section-title">Backed by <span className="gradient-text">Industry Leaders</span></h2>
          <p className="section-sub">Nexus '25 is powered by the best in tech and innovation.</p>
        </motion.div>

        {tiers.map((tier, ti) => (
          <motion.div
            key={tier.name}
            className="sponsor-tier"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: ti * 0.15, duration: 0.5 }}
          >
            <div className="tier-label" style={{ color: tier.color }}>{tier.name}</div>
            <div className="tier-logos">
              {tier.sponsors.map((s, i) => (
                <motion.div
                  key={s}
                  className="sponsor-logo glass"
                  whileHover={{ y: -4, borderColor: tier.color + '60' }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="sponsor-dot" style={{ background: tier.color }} />
                  <span>{s}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}

        <div className="sponsor-cta glass">
          <p>Interested in sponsoring Nexus '25?</p>
          <a href="mailto:sponsors@nexus25.edu" className="btn-outline">Get in Touch</a>
        </div>
      </div>
    </section>
  )
}
