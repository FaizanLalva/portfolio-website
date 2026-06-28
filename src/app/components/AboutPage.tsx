'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { ArrowLeft } from 'lucide-react'
import friendsPhoto from "figma:asset/023fbaf096df8a936ca9e690fa61ba592040ecbb.png"

interface AboutPageProps {
  onNavigateHome: () => void
}

const AboutPage = ({ onNavigateHome }: AboutPageProps) => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [scrollOpacity, setScrollOpacity] = useState(1)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      setIsScrolled(scrollY > 50)
      const maxScroll = 200
      const minOpacity = 0.6
      const opacity = Math.max(minOpacity, 1 - (scrollY / maxScroll) * (1 - minOpacity))
      setScrollOpacity(opacity)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'work', label: 'Work' },
    { id: 'about', label: 'About' },
  ]

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' }
    })
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Minimal nav */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-sm border-b border-gray-200/50 shadow-sm'
            : 'bg-transparent'
        }`}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          background: isScrolled ? 'rgba(255,255,255,0.95)' : 'transparent',
          borderBottom: isScrolled ? '1px solid rgba(229,231,235,0.5)' : 'none',
          transition: 'all 0.3s ease'
        }}
      >
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div
            className="flex items-center justify-end transition-opacity duration-300"
            style={{ opacity: scrollOpacity }}
          >
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-2">
              {navItems.map((item) => {
                const isActive = item.id === 'about'
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      if (item.id === 'about') return
                      onNavigateHome()
                      if (item.id !== 'home') {
                        setTimeout(() => {
                          const sectionId = item.id === 'work' ? 'projects' : item.id
                          const el = document.getElementById(sectionId)
                          if (el) {
                            const navHeight = 80
                            window.scrollTo({ top: el.offsetTop - navHeight, behavior: 'smooth' })
                          }
                        }, 100)
                      }
                    }}
                    className={`relative px-6 py-3 rounded-full transition-all duration-300 backdrop-blur-sm ${
                      isActive
                        ? 'bg-gray-900/90 text-white shadow-lg shadow-gray-900/25'
                        : 'text-gray-700 hover:text-gray-900 hover:bg-white/80 hover:shadow-md'
                    }`}
                    style={{
                      position: 'relative',
                      padding: '12px 24px',
                      borderRadius: '9999px',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '14px',
                      fontWeight: '500',
                      transition: 'all 0.3s ease',
                      backdropFilter: 'blur(8px)',
                      background: isActive ? 'rgba(17, 24, 39, 0.9)' : 'rgba(255, 255, 255, 0.1)',
                      color: isActive ? '#ffffff' : '#374151',
                      boxShadow: isActive
                        ? '0 10px 25px -5px rgba(17, 24, 39, 0.25), 0 8px 10px -6px rgba(17, 24, 39, 0.1)'
                        : '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                    }}
                    type="button"
                  >
                    {item.label}
                  </button>
                )
              })}
            </div>

            {/* Mobile Navigation */}
            <div className="md:hidden flex items-center gap-1 flex-wrap justify-end">
              {navItems.map((item) => {
                const isActive = item.id === 'about'
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      if (item.id === 'about') return
                      onNavigateHome()
                      if (item.id !== 'home') {
                        setTimeout(() => {
                          const sectionId = item.id === 'work' ? 'projects' : item.id
                          const el = document.getElementById(sectionId)
                          if (el) {
                            const navHeight = 80
                            window.scrollTo({ top: el.offsetTop - navHeight, behavior: 'smooth' })
                          }
                        }, 100)
                      }
                    }}
                    className={`relative px-3 py-2 rounded-full transition-all duration-300 backdrop-blur-sm ${
                      isActive
                        ? 'bg-gray-900/90 text-white shadow-lg'
                        : 'text-gray-700 hover:text-gray-900 hover:bg-white/80 hover:shadow-md'
                    }`}
                    style={{
                      position: 'relative',
                      padding: '8px 12px',
                      borderRadius: '9999px',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '12px',
                      fontWeight: '500',
                      transition: 'all 0.3s ease',
                      backdropFilter: 'blur(8px)',
                      background: isActive ? 'rgba(17, 24, 39, 0.9)' : 'rgba(255, 255, 255, 0.1)',
                      color: isActive ? '#ffffff' : '#374151',
                      textAlign: 'center'
                    }}
                    type="button"
                  >
                    {item.label}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="pt-28 pb-20 px-6">
        <div className="max-w-2xl mx-auto flex flex-col items-center">
          {/* Heading */}
          <motion.h1
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-3xl md:text-4xl text-gray-900 mb-10 text-center"
            style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
          >
            Hi, it's Faizan!
          </motion.h1>

          {/* Photo with arrow annotation */}
          <motion.div
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="relative w-full mb-16"
          >
            <img
              src={friendsPhoto}
              alt="Faizan with friends"
              className="w-full h-auto object-cover rounded-2xl"
            />
            {/* Fun arrow pointing to me */}
            <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none">
              <svg width="20" height="28" viewBox="0 0 20 28" fill="none">
                <path d="M10 0 L10 20 M3 14 L10 22 L17 14" stroke="#a855f7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="text-purple-500 text-sm mt-1 whitespace-nowrap" style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontStyle: 'italic' }}>
                that's me in the middle :)
              </span>
            </div>
          </motion.div>

          {/* Body text */}
          <div className="space-y-6 w-full">
            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-gray-500 leading-relaxed"
            >
              My academic background in <span className="text-purple-600">health sciences</span> has 
              deeply shaped the way I think about design. I'm drawn to the intersection of technology 
              and human well-being — where thoughtful interfaces can genuinely improve how people 
              navigate their daily lives. That curiosity led me to <span className="text-purple-600">UX/UI design</span>, 
              where I get to apply user-centered principles to craft experiences that feel intuitive 
              and actually serve people's needs.
            </motion.p>

            <motion.p
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-gray-500 leading-relaxed"
            >
              I thrive on solving ambiguous problems and have worked across diverse settings — from 
              fast-paced innovation labs to larger-scale teams — where I've delivered user-centered 
              solutions with measurable impact.
            </motion.p>

            <motion.div
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="space-y-1"
            >
              <p className="text-gray-500">In my free time, you can catch me</p>
              <ul className="text-gray-500 space-y-1 pl-1">
                <li>• Training muay thai 🥊</li>
                <li>• At the gym chasing a new PR 💪</li>
                <li>• Exploring new cities and cultures 🌍</li>
                <li>• Trying to read more books (emphasis on trying) 📚</li>
              </ul>
            </motion.div>

            <motion.div
              custom={5}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="pt-4"
            >
              <button
                onClick={() => {
                  onNavigateHome()
                  setTimeout(() => {
                    const el = document.getElementById('projects')
                    if (el) el.scrollIntoView({ behavior: 'smooth' })
                  }, 100)
                }}
                className="text-gray-900 underline underline-offset-4 decoration-gray-300 hover:decoration-purple-500 transition-colors"
              >
                Check out my work →
              </button>
            </motion.div>
          </div>

          {/* Photography Section */}
          <motion.div
            custom={6}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="w-full mt-20"
          >
            <h2
              className="text-2xl md:text-3xl text-gray-900 text-center mb-2"
              style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
            >
              Through my lens
            </h2>
            <p
              className="text-gray-400 text-center mb-10"
              style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontStyle: 'italic' }}
            >
              Little moments I couldn't let slip away
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  custom={7 + i * 0.5}
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  className={`bg-gray-100 rounded-xl overflow-hidden ${
                    i === 0 ? 'col-span-2 row-span-2 aspect-square' : 'aspect-square'
                  }`}
                >
                  <div className="w-full h-full flex items-center justify-center text-gray-300">
                    <span className="text-3xl">📷</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  )
}

export default AboutPage