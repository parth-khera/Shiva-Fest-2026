import { motion } from 'framer-motion'
import Gallery from '../components/Gallery'
import './Page.css'

export default function GalleryPage() {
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
            <div className="section-label">✦ Memories</div>
            <h1 className="page-title">Gallery</h1>
            <p className="page-sub">Relive the magic from Shiva Fest 2025 and the talent that makes Shivalik shine.</p>
          </motion.div>
        </div>
      </div>
      <Gallery />
    </>
  )
}
