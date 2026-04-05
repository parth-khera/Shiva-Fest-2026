import { motion } from 'framer-motion'
import { NavLink } from 'react-router-dom'
import { Mail, Phone, MapPin, Link, ExternalLink, Share2, Play } from 'lucide-react'
import './Footer.css'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Events', to: '/events' },
  { label: 'Schedule', to: '/schedule' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Team', to: '/team' },
]

const eventLinks = ['Bollywood Dance', 'Battle of Bands', 'Ramp Walk', 'Open Mic', 'Treasure Hunt']

const slugifyEvent = (name) => encodeURIComponent(name.toLowerCase())
const contact = [
  { icon: <Mail size={13} />, text: 'shivafest2026@college.edu' },
  { icon: <Phone size={13} />, text: '+91 98765 43210' },
  { icon: <MapPin size={13} />, text: 'Main Campus, City' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-glow" />
      <div className="container">
        <div className="footer-grid">

          <div className="footer-brand">
            <div className="footer-logo">
              <img src="/logo.png" alt="Shivalik College Logo" className="footer-college-logo" />
              <span className="footer-fest-name">SHIVA<span style={{ color: '#06b6d4' }}> FEST</span></span>
            </div>
            <p>The annual college festival where tradition meets culture. Two days of dance, music, art, and celebration.</p>
            <div className="social-links">
              {[Link, ExternalLink, Share2, Play].map((Icon, i) => (
                <motion.a key={i} href="#" className="social-icon glass" whileHover={{ y: -3, borderColor: 'rgba(124,58,237,0.5)' }}>
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h5>Quick Links</h5>
            <ul>
              {navLinks.map(l => (
                <li key={l.to}><NavLink to={l.to} end={l.to === '/'}>{l.label}</NavLink></li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h5>Events</h5>
            <ul>
              {eventLinks.map(e => <li key={e}><NavLink to={`/events?event=${slugifyEvent(e)}`}>{e}</NavLink></li>)}
            </ul>
          </div>

          <div className="footer-col">
            <h5>Contact</h5>
            <ul>
              {contact.map((c, i) => (
                <li key={i} className="contact-item">
                  {c.icon}<span>{c.text}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© 2026 Shiva Fest. All rights reserved.</p>
          <p>Made with ❤️ by the Shiva Fest Organizing Team</p>
        </div>
      </div>
    </footer>
  )
}
