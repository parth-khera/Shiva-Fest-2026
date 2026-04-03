import { useState, useEffect } from 'react'
import './index.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Events from './components/Events'
import Schedule from './components/Schedule'
import EventPDF from './components/EventPDF'
import Gallery from './components/Gallery'
import Team from './components/Team'
import StarNight from './components/StarNight'
import Register from './components/Register'
import Footer from './components/Footer'

export default function App() {
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark')

  return (
    <div>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      <About />
      <Events />
      <Schedule />
      <EventPDF />
      <Gallery />
      <StarNight />
      <Team />
      <Register />
      <Footer />
    </div>
  )
}
