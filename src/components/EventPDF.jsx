import { useState } from 'react'
import { motion } from 'framer-motion'
import { FileText, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react'
import './EventPDF.css'

export default function EventPDF() {
  const [expanded, setExpanded] = useState(false)

  return (
    <section id="brochure" className="pdf-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-label">✦ Event Brochure</div>
          <h2 className="section-title">Full Event <span className="gradient-text">Details & Schedule</span></h2>
          <p className="section-sub">Download or view the official Shiva Fest 2026 event brochure with complete details.</p>
        </motion.div>

        <motion.div
          className="pdf-card glass"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="pdf-header">
            <div className="pdf-icon">
              <FileText size={28} />
            </div>
            <div className="pdf-info">
              <h4>Shiva Fest 2026 — Official Event Brochure</h4>
              <p>Complete schedule, event rules, venue map, and registration details</p>
            </div>
            <div className="pdf-actions">
              <a href="/Event-pdf.pdf" target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ gap: 8, display: 'inline-flex', alignItems: 'center' }}>
                <ExternalLink size={15} />
                Open in New Tab
              </a>
              <a href="/Event-pdf.pdf" download className="btn-primary">
                <span>Download PDF</span>
              </a>
              <button className="toggle-btn glass" onClick={() => setExpanded(e => !e)}>
                {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                {expanded ? 'Hide' : 'Preview'}
              </button>
            </div>
          </div>

          {expanded && (
            <motion.div
              className="pdf-embed-wrap"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
            >
              <iframe
                src="/Event-pdf.pdf#toolbar=1&navpanes=0&scrollbar=1"
                className="pdf-embed"
                title="Shiva Fest 2026 Event Brochure"
              />
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
