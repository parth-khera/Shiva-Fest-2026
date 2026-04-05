import { motion } from 'framer-motion'
import Team from '../components/Team'
import './Page.css'

export default function TeamPage() {
  return (
    <>
      <div className="page-hero">
        <div className="page-hero-orb orb1" aria-hidden="true" />
        <div className="page-hero-orb orb2" aria-hidden="true" />
        <div className="container page-hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="section-label">✦ The People</div>
            <h1 className="page-title">Our Team</h1>
            <p className="page-sub">The passionate students who make Shiva Fest 2026 possible.</p>
          </motion.div>
        </div>
      </div>
      <Team />
    </>
  )
}
