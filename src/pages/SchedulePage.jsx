import { motion } from 'framer-motion'
import Schedule from '../components/Schedule'
import StarNight from '../components/StarNight'
import './Page.css'

export default function SchedulePage() {
  return (
    <>
      <div className="page-hero">
        <div className="page-hero-orb orb1" />
        <div className="page-hero-orb orb2" />
        <div className="container page-hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="section-label">✦ April 10 & 11, 2026</div>
            <h1 className="page-title">Schedule</h1>
            <p className="page-sub">Two days packed with performances, competitions, and a mystery star night.</p>
          </motion.div>
        </div>
      </div>
      <Schedule />
      <StarNight />
    </>
  )
}
