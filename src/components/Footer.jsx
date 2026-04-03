import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Link, ExternalLink, Share2, Play } from 'lucide-react'
import './Footer.css'

const links = {
  'Quick Links': ['About', 'Events', 'Schedule', 'Gallery', 'Register'],
  'Events': ['Bollywood Dance', 'Battle of Bands', 'Ramp Walk', 'Open Mic', 'Treasure Hunt'],
  'Contact': ['shivafest2026@college.edu', '+91 98765 43210', 'Main Campus, City'],
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-glow" />
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo" style={{ marginBottom: 16 }}>
              <img src="/logo.png" alt="Shivalik College Logo" className="footer-college-logo" />
              <span style={{ fontFamily: 'Space Grotesk', fontSize: 20, fontWeight: 700 }}>
                SHIVA<span style={{ color: '#06b6d4' }}> FEST</span>
              </span>
            </div>
            <p>The annual college festival where tradition meets culture. Two days of dance, music, art, and celebration.</p>
            <div className="social-links">
              {[Link, ExternalLink, Share2, Play].map((Icon, i) => (
                <motion.a key={i} href="#" className="social-icon glass" whileHover={{ y: -3, borderColor: 'rgba(124,58,237,0.5)' }}>
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(links).map(([title, items]) => (
            <div key={title} className="footer-col">
              <h5>{title}</h5>
              <ul>
                {items.map(item => (
                  <li key={item}>
                    {title === 'Contact' ? (
                      <span>{item}</span>
                    ) : (
                      <a href={`#${item.toLowerCase()}`}>{item}</a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <p>© 2026 Shiva Fest. All rights reserved.</p>
          <p>Made with ❤️ by the Shiva Fest Organizing Team</p>
        </div>
      </div>
    </footer>
  )
}
