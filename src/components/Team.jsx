import { motion } from 'framer-motion'
import { Link, ExternalLink, Share2 } from 'lucide-react'
import './Team.css'

const team = [
  { name: 'Anirudh Sharma',   role: 'President',                      photo: '/team-anirudh.jpeg',  color: '#7c3aed' },
  { name: 'Rifat Parvez',     role: 'General Secretary',              photo: '/team-rifat.jpeg',    color: '#06b6d4' },
  { name: 'Somesh Arya',      role: 'Head Coordinator',               photo: '/team-somesh.jpeg',   color: '#f59e0b' },
  { name: 'Parth Khera',      role: 'Jr. Head Coordinator & Tech Lead', photo: '/team-parth.jpg',   color: '#10b981' },
  { name: 'Neha Tyagi',       role: 'Coordinator & Choreographer',    photo: '/team-neha.jpeg',     color: '#ec4899' },
  { name: 'Raunit',           role: 'Coordinator & Drama Head',       photo: '/team-raunit.jpeg',   color: '#a78bfa' },
  { name: 'Navjot',           role: 'Coordinator — Ramp Walk',        photo: '/team-navjot.jpg',    color: '#ffd700' },
  { name: 'Mayank Chaudhary', role: 'Media Head',                     photo: '/team-mayank.jpeg',   color: '#f97316' },
]

export default function Team() {
  return (
    <section id="team">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-label">✦ Our Team</div>
          <h2 className="section-title">The Minds Behind <span className="gradient-text">Shiva Fest 2026</span></h2>
          <p className="section-sub">A passionate team of students making the magic happen.</p>
        </motion.div>

        <div className="team-grid">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              className="team-card glass"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              whileHover={{ y: -8 }}
            >
              <div className="member-photo-wrap" style={{ borderColor: `${member.color}50` }}>
                <img
                  src={member.photo}
                  alt={member.name}
                  className="member-photo"
                  onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }}
                />
                <div
                  className="member-avatar-fallback"
                  style={{ background: `linear-gradient(135deg, ${member.color}40, ${member.color}15)`, color: member.color, display: 'none' }}
                >
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="member-photo-ring" style={{ background: `conic-gradient(${member.color}, transparent, ${member.color})` }} />
              </div>

              <h4 className="member-name">{member.name}</h4>
              <div className="member-role" style={{ color: member.color }}>{member.role}</div>

              <div className="member-socials">
                {[Link, ExternalLink, Share2].map((Icon, j) => (
                  <button key={j} className="social-btn">
                    <Icon size={14} />
                  </button>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
