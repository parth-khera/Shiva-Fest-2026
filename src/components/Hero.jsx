import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Calendar, MapPin, Users } from 'lucide-react'
import './Hero.css'

function Particles() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animId
    let particles = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.3,
        dx: (Math.random() - 0.5) * 0.4,
        dy: (Math.random() - 0.5) * 0.4,
        o: Math.random() * 0.5 + 0.1,
        color: Math.random() > 0.5 ? '#7c3aed' : '#06b6d4'
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.globalAlpha = p.o
        ctx.fill()
        p.x += p.dx; p.y += p.dy
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1
      })

      // Draw connections
      ctx.globalAlpha = 1
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(124,58,237,${0.08 * (1 - dist / 120)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }
      animId = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize) }
  }, [])

  return <canvas ref={canvasRef} className="hero-canvas" />
}

const stats = [
  { icon: <Calendar size={16} />, label: 'April 10–11, 2026' },
  { icon: <MapPin size={16} />, label: 'Main Campus Grounds' },
  { icon: <Users size={16} />, label: '5000+ Participants' },
]

const fadeUp = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0 } }

export default function Hero() {
  const navigate = useNavigate()
  return (
    <section className="hero" id="hero">
      <Particles />
      <div className="hero-orb orb1" />
      <div className="hero-orb orb2" />
      <div className="hero-orb orb3" />

      <div className="container hero-content">
        <motion.div
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.15 } } }}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={fadeUp} className="hero-badge">
            <span className="badge-dot" />
            Annual College Fest 2026
          </motion.div>

          <motion.h1 variants={fadeUp} className="hero-title">
            Where Tradition Meets<br />
            <span className="gradient-text">Culture & Energy</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="hero-desc">
            Two days of dance, music, art, and competition. Join thousands of students
            in the most electrifying college festival of the year.
          </motion.p>

          <motion.div variants={fadeUp} className="hero-actions">
            <button className="btn-primary" onClick={() => { const el = document.getElementById('register'); el ? el.scrollIntoView({ behavior: 'smooth' }) : navigate('/') }}>
              <span>Register Now</span>
              <ArrowRight size={18} />
            </button>
            <button className="btn-outline" onClick={() => navigate('/events')}>
              Explore Events
            </button>
          </motion.div>

          <motion.div variants={fadeUp} className="hero-stats">
            {stats.map((s, i) => (
              <div key={i} className="hero-stat glass">
                {s.icon}
                <span>{s.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <div className="hero-scroll">
        <motion.div
          className="scroll-indicator"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
        />
      </div>
    </section>
  )
}
