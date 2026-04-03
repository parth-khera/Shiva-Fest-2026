import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Music2, Footprints, Shirt, Guitar, Puzzle, Palette, Map, Theater, Mic2, Brain, MessageSquare, Film, Trophy, Clock } from 'lucide-react'
import './Events.css'

const categories = {
  Formal: [
    { icon: <Footprints size={26} />, title: 'Opening Classical Dance', desc: 'Invocation performance — a graceful classical dance to inaugurate the fest.', duration: '5 min', color: '#f59e0b' },
    { icon: <Music2 size={26} />, title: 'Punjabi (Bhangra/Gidda)', desc: 'High-energy cultural dance celebrating the vibrant spirit of Punjab.', duration: '6 min', color: '#ec4899' },
    { icon: <Trophy size={26} />, title: 'Rajasthani (Ghoomar)', desc: 'Royal heritage dance showcasing the elegance of Rajasthan.', duration: '6 min', color: '#f59e0b' },
    { icon: <Footprints size={26} />, title: 'Himachali & Garhwali', desc: 'Folk dance of the hills — celebrating mountain culture and tradition.', duration: '7 min', color: '#06b6d4' },
    { icon: <Film size={26} />, title: 'Bollywood Dance', desc: 'Energetic cinematic performance with iconic Bollywood choreography.', duration: '5 min', color: '#7c3aed' },
    { icon: <Music2 size={26} />, title: 'Western Dance', desc: 'Modern choreography blending contemporary and hip-hop styles.', duration: '5 min', color: '#10b981' },
    { icon: <Mic2 size={26} />, title: 'Funny Dance', desc: 'Comedy performance that brings laughter and joy to the stage.', duration: '5 min', color: '#f59e0b' },
    { icon: <Shirt size={26} />, title: 'Ramp Walk', desc: 'Fashion showcase — students walk the ramp in stunning outfits.', duration: '30 min', color: '#ec4899' },
    { icon: <Guitar size={26} />, title: 'Battle of Bands', desc: 'Live music competition — bands compete for the ultimate title.', duration: 'Live', color: '#7c3aed', tag: 'Flagship' },
  ],
  Informal: [
    { icon: <Puzzle size={26} />, title: 'Jenga', desc: 'Test your steady hands in this classic block-stacking challenge.', duration: '1.5 hrs', color: '#06b6d4', venue: 'C Block Reception' },
    { icon: <Music2 size={26} />, title: 'Musical Chairs', desc: 'Classic musical chairs competition on the basketball court.', duration: '2 hrs', color: '#f59e0b', venue: 'Basketball Court' },
    { icon: <Palette size={26} />, title: 'On Spot Painting', desc: 'Express your creativity on canvas with a surprise theme.', duration: '3 hrs', color: '#ec4899', venue: 'C-401' },
    { icon: <Map size={26} />, title: 'Treasure Hunt', desc: 'Solve clues and race across campus to find the hidden treasure.', duration: '3 hrs', color: '#10b981', venue: 'Campus-wide' },
    { icon: <Theater size={26} />, title: 'Nukkad Natak', desc: 'Street theatre performances on social themes — raw and powerful.', duration: '3 hrs', color: '#7c3aed', venue: 'Basketball Court' },
    { icon: <Palette size={26} />, title: 'Poster Making', desc: 'Design impactful posters on a given theme within the time limit.', duration: '3 hrs', color: '#f59e0b', venue: 'C-401' },
    { icon: <Trophy size={26} />, title: 'Best out of Waste', desc: 'Create something amazing from waste materials — creativity wins!', duration: '3 hrs', color: '#06b6d4', venue: 'B-003' },
    { icon: <Mic2 size={26} />, title: 'Open Mic', desc: 'Your stage, your voice — poetry, comedy, music, anything goes.', duration: '6 hrs', color: '#ec4899', venue: 'B-006 Seminar', tag: 'All Day' },
    { icon: <Film size={26} />, title: 'Next Gen Creator', desc: 'Short-form content creation challenge for aspiring digital creators.', duration: '6 hrs', color: '#7c3aed', venue: 'A-309', tag: 'New' },
    { icon: <Brain size={26} />, title: 'Quiz', desc: 'Battle of wits — general knowledge, current affairs, and more.', duration: '6 hrs', color: '#10b981', venue: 'C-407' },
    { icon: <MessageSquare size={26} />, title: 'Debate', desc: 'Sharpen your arguments and persuade the judges on hot topics.', duration: '6 hrs', color: '#f59e0b', venue: 'Pharmacy Seminar' },
    { icon: <Film size={26} />, title: 'Clip Making', desc: 'Shoot and edit a short clip on campus within the time limit.', duration: '2 hrs', color: '#06b6d4', venue: 'C-110' },
  ],
}

export default function Events() {
  const [active, setActive] = useState('Formal')

  return (
    <section id="events">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-label">✦ Events</div>
          <h2 className="section-title">Compete. Create. <span className="gradient-text">Celebrate.</span></h2>
          <p className="section-sub">Formal stage performances and informal fun events across two electrifying days.</p>
        </motion.div>

        <div className="events-tabs">
          {Object.keys(categories).map(cat => (
            <button
              key={cat}
              className={`tab-btn ${active === cat ? 'active' : ''}`}
              onClick={() => setActive(cat)}
            >
              {cat} Events
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="events-grid"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {categories[active].map((ev, i) => (
              <motion.div
                key={ev.title}
                className="event-card glass"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -6 }}
                style={{ '--card-color': ev.color }}
              >
                {ev.tag && <div className="event-tag">{ev.tag}</div>}
                <div className="event-icon" style={{ background: `${ev.color}22`, color: ev.color }}>
                  {ev.icon}
                </div>
                <h3 className="event-title">{ev.title}</h3>
                <p className="event-desc">{ev.desc}</p>
                <div className="event-footer">
                  <div className="event-meta">
                    <div className="event-duration">
                      <Clock size={12} />
                      <span>{ev.duration}</span>
                    </div>
                    {ev.venue && <div className="event-venue">{ev.venue}</div>}
                  </div>
                </div>
                <div className="card-glow" style={{ background: `radial-gradient(circle at 50% 100%, ${ev.color}20, transparent 70%)` }} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
