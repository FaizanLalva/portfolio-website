'use client'

import { motion } from 'framer-motion'
import { ArrowDown, Linkedin, Mail } from 'lucide-react'

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  }

  const scrollToWork = (e) => {
    if (e) {
      e.preventDefault()
      e.stopPropagation()
    }
    
    const projectsElement = document.getElementById('projects')
    if (!projectsElement) return

    const headerOffset = 80
    const elementPosition = Math.max(0, projectsElement.offsetTop - headerOffset)

    // Multiple scroll methods for reliability
    window.scrollTo(0, elementPosition)
    
    setTimeout(() => {
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      })
    }, 50)
  }

  const handleEmailClick = () => {
    window.open('mailto:Lalvafaizan@gmail.com', '_blank')
  }

  const handleLinkedInClick = () => {
    window.open('https://www.linkedin.com/in/faizanlalva', '_blank')
  }

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-50 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-50 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          <motion.div variants={itemVariants} className="space-y-6">
            
            
            <motion.p 
              variants={itemVariants}
              className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              <span className="italic underline decoration-purple-600 underline-offset-4">Faizan</span> is a product designer who unravels problems at their{' '}
              <span className="italic underline decoration-purple-600 underline-offset-4 text-purple-700">roots</span>, weaving empathy and human behavioural insights into intuitive digital experiences. A{' '}
              <span className="italic underline decoration-purple-600 underline-offset-4 text-purple-700">cancer survivor</span>, martial arts practitioner, and fitness enthusiast, he thrives on creating{' '}
              <span className="italic underline decoration-purple-600 underline-offset-4 text-purple-700">resilient</span> solutions where thoughtful design helps people{' '}
              <span className="italic underline decoration-purple-600 underline-offset-4 text-purple-700">thrive</span> and connect.
            </motion.p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="pt-16"
          >
            <motion.button
              onClick={scrollToWork}
              className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
              whileHover={{ y: 5 }}
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              title="Scroll to projects"
              type="button"
            >
              <ArrowDown className="w-6 h-6 mx-auto" />
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero