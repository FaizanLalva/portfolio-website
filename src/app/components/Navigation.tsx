'use client'

import { useState, useEffect } from 'react'

const Navigation = ({ onNavigateToAbout }: { onNavigateToAbout?: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const [scrollOpacity, setScrollOpacity] = useState(1)

  // Simple scroll detection
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      setIsScrolled(scrollY > 50)

      // Calculate opacity based on scroll position (dim when scrolled down)
      const maxScroll = 200 // Start dimming after 200px
      const minOpacity = 0.6 // Minimum opacity (60%)
      const opacity = Math.max(minOpacity, 1 - (scrollY / maxScroll) * (1 - minOpacity))
      setScrollOpacity(opacity)

      // Simple section detection
      const sections = ['hero', 'projects', 'contact']
      const navHeight = 80
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i])
        if (element && scrollY >= element.offsetTop - navHeight - 100) {
          setActiveSection(sections[i])
          break
        }
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    if (sectionId === 'about' && onNavigateToAbout) {
      onNavigateToAbout()
      return
    }
    console.log('🔥 SCROLLING TO:', sectionId) // Debug log
    
    const element = document.getElementById(sectionId)
    if (!element) {
      console.error('❌ Element not found:', sectionId)
      return
    }

    const navHeight = 80
    const targetPosition = sectionId === 'hero' ? 0 : element.offsetTop - navHeight

    // Force immediate scroll
    window.scrollTo(0, targetPosition)
    
    // Add smooth scroll after
    setTimeout(() => {
      window.scrollTo({ top: targetPosition, behavior: 'smooth' })
    }, 50)
  }

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'projects', label: 'Work' },
    { id: 'about', label: 'About', isPage: true },
  ]

  return (
    <>


      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-sm border-b border-gray-200/50 shadow-sm' 
            : 'bg-transparent'
        }`}
        style={{
          // Fallback inline styles to ensure visibility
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
        <nav className="max-w-6xl mx-auto px-6 py-4">
          <div 
            className="flex items-center justify-end transition-opacity duration-300"
            style={{ opacity: scrollOpacity }}
          >
            {/* Desktop Navigation - Centered floating buttons */}
            <div className="hidden md:flex items-center gap-2">
              {navItems.map((item) => {
                const isActive = activeSection === item.id
                
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      console.log('🚀 Button clicked:', item.id)
                      scrollToSection(item.id)
                    }}
                    className={`relative px-6 py-3 rounded-full transition-all duration-300 backdrop-blur-sm ${
                      isActive 
                        ? 'bg-gray-900/90 text-white shadow-lg shadow-gray-900/25' 
                        : 'text-gray-700 hover:text-gray-900 hover:bg-white/80 hover:shadow-md'
                    }`}
                    style={{
                      // Fallback inline styles for reliability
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

            {/* Mobile Navigation - Compact horizontal layout */}
            <div className="md:hidden flex items-center gap-1 flex-wrap justify-end">
              {navItems.map((item) => {
                const isActive = activeSection === item.id
                
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      console.log('🚀 Button clicked:', item.id)
                      scrollToSection(item.id)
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
        </nav>
      </header>

      {/* Mobile Navigation - Temporarily hidden */}
      <div className="md:hidden fixed top-20 left-0 right-0 bg-white/95 backdrop-blur-md border-b border-gray-200/50 z-40" style={{display: 'none'}}>
        <div className="px-6 py-4">
          <div className="flex flex-col space-y-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id
              
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                    isActive 
                      ? 'bg-gray-900 text-white' 
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100/80'
                  }`}
                  type="button"
                >
                  {item.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </>
  )
}

export default Navigation