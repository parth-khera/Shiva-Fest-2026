import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ZoomIn } from 'lucide-react'
import './Gallery.css'

const items = [
  {
    src: '/gallery1.png',
    label: 'Opening Night',
    caption: 'Shiva Fest 2025 — Grand opening ceremony lighting up the stage',
    span: 'tall',
    color: '#7c3aed'
  },
  {
    src: '/gallery2.png',
    label: 'Cultural Performances',
    caption: 'Shiva Fest 2025 — Students bringing folk and classical dance to life',
    span: '',
    color: '#f59e0b'
  },
  {
    src: '/gallery3.png',
    label: 'Stage Moments',
    caption: 'Shiva Fest 2025 — Electrifying performances on the main stage',
    span: '',
    color: '#06b6d4'
  },
  {
    src: '/gallery4.png',
    label: 'Crowd & Energy',
    caption: 'Shiva Fest 2025 — The audience soaking in every moment',
    span: 'wide',
    color: '#ec4899'
  },
  {
    src: '/gallery5.png',
    label: 'Ramp Walk',
    caption: 'Shiva Fest 2025 — Fashion, style, and confidence on the ramp',
    span: '',
    color: '#10b981'
  },
  {
    src: '/gallery6.png',
    label: 'Fest Highlights',
    caption: 'Shiva Fest 2025 — Unforgettable closing moments',
    span: '',
    color: '#a78bfa'
  },
  {
    src: '/gallery-talent.png',
    label: 'Talent of Shivalik',
    caption: 'Shivalik College — Where extraordinary talent meets the spotlight',
    span: 'wide',
    color: '#ffd700'
  },
]

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null)

  return (
    <section id="gallery">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-label">✦ Gallery</div>
          <h2 className="section-title">Moments That <span className="gradient-text">Define Us</span></h2>
          <p className="section-sub">Relive the magic from Shiva Fest 2025 and the talent that makes Shivalik shine.</p>
        </motion.div>

        <div className="gallery-grid">
          {items.map((item, i) => (
            <motion.div
              key={i}
              className={`gallery-item ${item.span}`}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setLightbox(item)}
            >
              <img src={item.src} alt={item.label} className="gallery-img" />
              <div className="gallery-overlay">
                <ZoomIn size={20} className="zoom-icon" />
                <div className="gallery-caption">
                  <span className="caption-title">{item.label}</span>
                  <span className="caption-sub">{item.caption}</span>
                </div>
              </div>
              <div className="gallery-number">0{i + 1}</div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              className="lightbox-inner"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              onClick={e => e.stopPropagation()}
            >
              <button className="lightbox-close" onClick={() => setLightbox(null)}><X size={20} /></button>
              <img src={lightbox.src} alt={lightbox.label} />
              <div className="lightbox-caption">
                <strong>{lightbox.label}</strong>
                <span>{lightbox.caption}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
