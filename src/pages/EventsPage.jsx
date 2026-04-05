import { motion } from 'framer-motion'
import Events from '../components/Events'
import EventPDF from '../components/EventPDF'
import './Page.css'

export default function EventsPage() {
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
            <div className="section-label">✦ Shiva Fest 2026</div>
            <h1 className="page-title">Events</h1>
            <p className="page-sub">Formal stage performances and informal fun events across two electrifying days.</p>
          </motion.div>
        </div>
      </div>
      <Events />
      <EventPDF />
    </>
  )
}
