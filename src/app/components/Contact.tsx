'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const Contact = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  }

  return (
    <section id="contact" className="py-20 bg-white" ref={ref}>
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-10"
        >
          {/* Thin divider */}
          <motion.hr variants={itemVariants} className="border-t border-gray-300" />

          {/* Heading */}
          <motion.h2 variants={itemVariants} className="text-2xl md:text-3xl text-gray-900" style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>Thank you for stopping by!</motion.h2>

          {/* Body text */}
          <motion.p variants={itemVariants} className="text-gray-500 leading-relaxed max-w-2xl">Thanks for scrolling! I know your time is valuable, so I appreciate the visit. If my work sparked an idea, or if you just want to swap workout routines and chat about what's currently trending in tech, don't be a stranger.</motion.p>

          {/* Links */}
          <motion.div variants={itemVariants} className="flex items-center gap-8">
            <a
              href="https://www.linkedin.com/in/faizanlalva/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-900 underline underline-offset-4 decoration-gray-300 hover:decoration-purple-500 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="mailto:lalvafaizan@gmail.com"
              className="text-gray-900 underline underline-offset-4 decoration-gray-300 hover:decoration-purple-500 transition-colors"
            >
              Email
            </a>
          </motion.div>

          {/* Footer */}
          <motion.p variants={itemVariants} className="text-center text-sm text-gray-400 pt-12">
            Made with <span className="text-purple-500">💜</span> + <span>☕</span> + late nights
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact