import { motion } from 'framer-motion'
import { useState } from 'react'
import './Schedule.css'

const days = {
  'Day 1 — Apr 10': [
    { time: '09:00 AM', title: 'Registration & Check-in', type: 'ceremony', desc: 'Participants collect their kits and register at the venue.' },
    { time: '09:30 AM', title: 'Informal Events Begin', type: 'informal', desc: 'Jenga, Musical Chairs, On Spot Painting, Treasure Hunt, Nukkad Natak, Open Mic, Next Gen Creator, Quiz, Debate all kick off simultaneously.' },
    { time: '10:00 AM', title: 'Opening Ceremony', type: 'ceremony', desc: 'Grand inauguration with the Opening Classical Dance (Invocation Performance).' },
    { time: '10:30 AM', title: 'Punjabi — Bhangra/Gidda', type: 'formal', desc: 'High-energy Punjabi folk dance performance on the main stage.' },
    { time: '11:00 AM', title: 'Rajasthani — Ghoomar', type: 'formal', desc: 'Royal heritage dance showcasing the elegance of Rajasthan.' },
    { time: '11:30 AM', title: 'Himachali & Garhwali Folk Dance', type: 'formal', desc: 'Folk dance of the hills celebrating mountain culture.' },
    { time: '12:30 PM', title: 'Poster Making & Best out of Waste', type: 'informal', desc: 'Afternoon informal events begin at C-401 and B-003.' },
    { time: '02:00 PM', title: 'Bollywood Dance', type: 'formal', desc: 'Energetic cinematic performance with iconic Bollywood choreography.' },
    { time: '02:30 PM', title: 'Western Dance', type: 'formal', desc: 'Modern choreography blending contemporary and hip-hop styles.' },
    { time: '03:00 PM', title: 'Funny Dance', type: 'formal', desc: 'Comedy performance bringing laughter and joy to the stage.' },
    { time: '04:00 PM', title: 'Ramp Walk', type: 'formal', desc: 'Fashion showcase — students walk the ramp in stunning outfits.' },
    { time: '06:00 PM', title: 'Day 1 Wrap-up', type: 'ceremony', desc: 'End of Day 1 events. Results for morning informal events announced.' },
  ],
  'Day 2 — Apr 11': [
    { time: '09:30 AM', title: 'Clip Making Begins', type: 'informal', desc: 'Short film/clip making challenge kicks off at C-110. 2-hour window.' },
    { time: '10:00 AM', title: 'Battle of Bands — Semifinals', type: 'formal', desc: 'Live music competition heats up — bands battle for a spot in the finals.' },
    { time: '12:00 PM', title: 'Informal Events Finals', type: 'informal', desc: 'Quiz, Debate, Open Mic, and Next Gen Creator finals and judging.' },
    { time: '02:00 PM', title: 'Battle of Bands — Finals', type: 'formal', desc: 'Top bands compete for the Battle of Bands championship title.' },
    { time: '04:00 PM', title: 'Prize Distribution', type: 'ceremony', desc: 'Awards ceremony for all formal and informal event winners.' },
    { time: '05:30 PM', title: 'Closing Ceremony', type: 'ceremony', desc: 'Grand finale — thank you notes, memories, and the official close of Shiva Fest 2026.' },
    { time: '07:00 PM', title: '⭐ Star Night', type: 'starnight', desc: 'The biggest surprise of Shiva Fest 2026 — a mystery celebrity performance. Identity to be revealed on the night itself. Stay tuned!' },
  ],
}

const typeColors = {
  formal:   { bg: 'rgba(124,58,237,0.15)', border: 'rgba(124,58,237,0.4)', dot: '#7c3aed',  label: 'Formal' },
  informal: { bg: 'rgba(245,158,11,0.15)', border: 'rgba(245,158,11,0.4)', dot: '#f59e0b',  label: 'Informal' },
  ceremony: { bg: 'rgba(6,182,212,0.15)',  border: 'rgba(6,182,212,0.4)',  dot: '#06b6d4',  label: 'Ceremony' },
  starnight:{ bg: 'rgba(255,215,0,0.12)',  border: 'rgba(255,215,0,0.5)',  dot: '#ffd700',  label: '⭐ Star Night' },
}

export default function Schedule() {
  const [activeDay, setActiveDay] = useState('Day 1 — Apr 10')

  return (
    <section id="schedule" className="schedule-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-label">✦ Schedule</div>
          <h2 className="section-title">Two Days of <span className="gradient-text">Pure Energy</span></h2>
          <p className="section-sub">Plan your Shiva Fest 2026 experience — April 10 & 11, 2026.</p>
        </motion.div>

        <div className="day-tabs">
          {Object.keys(days).map(day => (
            <button
              key={day}
              className={`day-tab ${activeDay === day ? 'active' : ''}`}
              onClick={() => setActiveDay(day)}
            >
              {day.split(' — ')[0]}
              <span className="day-date">{day.split(' — ')[1]}</span>
            </button>
          ))}
        </div>

        <div className="timeline">
          {days[activeDay].map((item, i) => (
            <motion.div
              key={`${activeDay}-${i}`}
              className="timeline-item"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.07, duration: 0.4 }}
            >
              <div className="timeline-time">{item.time}</div>
              <div className="timeline-connector">
                <div className="timeline-dot" style={{ background: typeColors[item.type].dot }} />
                {i < days[activeDay].length - 1 && <div className="timeline-line" />}
              </div>
              <motion.div
                className="timeline-card glass"
                whileHover={{ x: 6, borderColor: typeColors[item.type].border }}
                transition={{ duration: 0.2 }}
              >
                <div className="timeline-type" style={{ background: typeColors[item.type].bg, color: typeColors[item.type].dot, borderColor: typeColors[item.type].border }}>
                  {typeColors[item.type].label}
                </div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
