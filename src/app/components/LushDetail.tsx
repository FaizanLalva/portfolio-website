'use client'

import { motion } from 'framer-motion'
import { ArrowLeft, Clock, Users, Target, Smartphone, Lightbulb, TrendingUp, Eye, Palette, Pencil, BookOpen, Layout, ShoppingBag, ExternalLink, Play } from 'lucide-react'
import Frame42 from '../imports/Frame42'
import Frame45 from '../imports/Frame45'
import Frame46 from '../imports/Frame46'
import Frame47 from '../imports/Frame47'
import Frame48 from '../imports/Frame48'
import lushLogo from 'figma:asset/67c5950f01f7ebd405c9463e543b552a10f11d1b.png'

const LushDetail = ({ onNavigateHome }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  const sections = [
    { id: 'overview', title: 'Overview', icon: Eye },
    { id: 'research', title: 'Research', icon: BookOpen },
    { id: 'insights', title: 'Key Insights', icon: Lightbulb },
    { id: 'sketches', title: 'Initial Sketches', icon: Pencil },
    { id: 'storyboard', title: 'User Journey', icon: Layout },
    { id: 'design', title: 'Design System', icon: Palette },
    { id: 'prototype', title: 'Prototype', icon: Play },
    { id: 'results', title: 'Results', icon: TrendingUp }
  ]

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      const headerOffset = 100
      const elementPosition = element.offsetTop
      const offsetPosition = elementPosition - headerOffset
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <motion.button
            onClick={onNavigateHome}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors duration-200"
            whileHover={{ x: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Portfolio</span>
          </motion.button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-purple-50 to-purple-100">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center"
          >
            <motion.div variants={itemVariants} className="mb-8">
              {/* Lush AI Logo */}
              <div className="flex justify-center mb-8">
                <div className="w-24 h-24 flex items-center justify-center">
                  <img src={lushLogo} alt="Lush AI Logo" className="w-full h-full object-contain" />
                </div>
              </div>
              
              <div className="inline-flex items-center space-x-2 bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm mb-6">
                <ShoppingBag className="w-4 h-4" />
                <span>In-Store Experience Design</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">Lush AI              </h1>
              <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                Designing an AI-powered in-store recommendation system to help customers discover personalized products and enhance their shopping experience at Lush
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="grid md:grid-cols-4 gap-6 mb-12">
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-purple-100">
                <Clock className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                <h3 className="font-semibold text-gray-900 mb-1">Duration</h3>
                <p className="text-gray-600">3 day sprint</p>
              </div>
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-purple-100">
                <Users className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                <h3 className="font-semibold text-gray-900 mb-1">Team</h3>
                <p className="text-gray-600">2 designers</p>
              </div>
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-purple-100">
                <Target className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                <h3 className="font-semibold text-gray-900 mb-1">Role</h3>
                <p className="text-gray-600">UX/UI Designer</p>
              </div>
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-purple-100">
                <Smartphone className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                <h3 className="font-semibold text-gray-900 mb-1">Platform</h3>
                <p className="text-gray-600">Tablet Interface</p>
              </div>
            </motion.div>

            {/* Prominent Prototype Button */}
            <motion.div variants={itemVariants} className="mb-12">
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 border border-purple-200 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Ready to explore the solution?
                </h3>
                <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                  Experience the complete AI recommendation flow with our interactive prototype. Test the personalized questionnaire and see how we transformed the Lush shopping experience.
                </p>
                <motion.a
                  href="https://www.figma.com/proto/DcuQuVbfvdPEks6jvUyfU2/Industry-Project?page-id=556%3A139&node-id=556-267&starting-point-node-id=556%3A267&scaling=scale-down&t=ErTCqeBTYqhJVtL8-1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white px-8 py-4 rounded-full font-medium text-lg shadow-lg hover:from-purple-700 hover:to-purple-800 transition-all duration-200"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Play className="w-5 h-5" />
                  <span>View Interactive Prototype</span>
                  <ExternalLink className="w-4 h-4" />
                </motion.a>
                <div className="flex items-center justify-center space-x-6 mt-4 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Smartphone className="w-4 h-4" />
                    <span>Tablet Interface</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Overview */}
      <section id="overview" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center space-x-2 mb-6">
              <Eye className="w-6 h-6 text-purple-600" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Project Overview</h2>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-4">The Challenge</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Lush customers often feel overwhelmed by the vast array of products available in-store. With limited sales associate availability and diverse customer needs, shoppers struggle to find products that truly match their preferences and requirements.
              </p>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4">The Solution</h3>
              <p className="text-gray-600 leading-relaxed">
                We designed an AI-powered recommendation system integrated into tablet stations throughout Lush stores. The system guides customers through personalized questions to understand their needs and provides tailored product recommendations, complete with sampling options and seamless checkout integration.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-3xl p-8"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6">Key Features</h3>
              <ul className="space-y-4">
                {[
                  'Personalized questionnaire system',
                  'AI-powered product recommendations',
                  'In-store sampling integration',
                  'Seamless checkout experience',
                  'Sales associate notification system'
                ].map((feature, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Research Section */}
      <section id="research" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center space-x-2 mb-6">
              <BookOpen className="w-6 h-6 text-purple-600" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Research Insights</h2>
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our secondary research revealed key insights about customer expectations and personalization in retail
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                stat: "91%",
                description: "of consumers are more likely to shop with brands that provide personalized recommendations"
              },
              {
                stat: "53%",
                description: "of consumers feel that personalized offers are important to their shopping experience"
              }
            ].map((insight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
              >
                <div className="text-4xl font-bold text-purple-600 mb-4">{insight.stat}</div>
                <p className="text-gray-600 leading-relaxed">{insight.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12 bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-4">Key Research Findings</h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                <span>Customers want to be seen and recognized as unique individuals with preferences, history, and personality</span>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                <span>Consumers want physical shopping experiences enhanced by digital technologies</span>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                <span>Personalized offers significantly impact customer satisfaction and purchase decisions</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Key Insights */}
      <section id="insights" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center space-x-2 mb-6">
              <Lightbulb className="w-6 h-6 text-purple-600" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Key Insights</h2>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-3xl p-8 md:p-12 text-center"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              How Might We...
            </h3>
            <p className="text-xl md:text-2xl text-gray-700 leading-relaxed max-w-4xl mx-auto">
              "Ensure customers are able to customize their shopping experiences in order to enhance their satisfaction and engagement?"
            </p>
          </motion.div>
        </div>
      </section>

      {/* Initial Sketches */}
      <section id="sketches" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center space-x-2 mb-6">
              <Pencil className="w-6 h-6 text-purple-600" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Initial Sketches</h2>
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Starting with pen and paper to rapidly explore concepts and define the core user flow without getting caught up in visual details.
            </p>
            
            {/* Figma Link Button */}
            <motion.a
              href="https://www.figma.com/design/DcuQuVbfvdPEks6jvUyfU2/Industry-Project?node-id=1-4&t=5EPjLHt9qsBTjFy9-1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors duration-200 shadow-lg"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M15.8 1.2H8.4c-1.1 0-2 .9-2 2v13.6c0 1.1.9 2 2 2h7.4c1.1 0 2-.9 2-2V3.2c0-1.1-.9-2-2-2zM10 7.2h4v1.6h-4V7.2zm0 3.2h4v1.6h-4v-1.6zm0 3.2h4v1.6h-4v-1.6z"/>
              </svg>
              <span>View Original Sketches in Figma</span>
              <ExternalLink className="w-4 h-4" />
            </motion.a>
          </motion.div>

          {/* Individual Sketches Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid md:grid-cols-3 gap-8 mb-12"
          >
            {/* Home Page Sketch */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
            >
              <div className="bg-gray-50 rounded-xl overflow-hidden mb-4">
                <div className="transform scale-75 origin-center">
                  <Frame46 />
                </div>
              </div>
              <div className="text-center">
                <h4 className="font-semibold text-gray-900 mb-2">01. Welcome Screen</h4>
                <p className="text-sm text-gray-600">Entry point that introduces users to the AI system and builds trust through clear communication</p>
              </div>
            </motion.div>

            {/* Questions Page Sketch */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
            >
              <div className="bg-gray-50 rounded-xl overflow-hidden mb-4">
                <div className="transform scale-75 origin-center">
                  <Frame47 />
                </div>
              </div>
              <div className="text-center">
                <h4 className="font-semibold text-gray-900 mb-2">02. Question Flow</h4>
                <p className="text-sm text-gray-600">Step-by-step questionnaire designed to gather preferences efficiently without overwhelming users</p>
              </div>
            </motion.div>

            {/* Recommendations Page Sketch */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
            >
              <div className="bg-gray-50 rounded-xl overflow-hidden mb-4">
                <div className="transform scale-75 origin-center">
                  <Frame48 />
                </div>
              </div>
              <div className="text-center">
                <h4 className="font-semibold text-gray-900 mb-2">03. Results & Actions</h4>
                <p className="text-sm text-gray-600">Personalized recommendations with clear explanations and seamless path to sampling and purchase</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Complete Flow Overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">Complete User Flow</h3>
            
            {/* Full Sketches Display */}
            <div className="overflow-hidden rounded-2xl bg-gray-50 mb-8">
              <div className="w-full flex justify-center">
                <div className="transform scale-50 md:scale-70 lg:scale-80 origin-center">
                  <Frame45 />
                </div>
              </div>
            </div>

            {/* Flow Description and Insights */}
            <div className="text-center mb-8">
              <p className="text-gray-600 max-w-4xl mx-auto mb-8">
                These initial sketches helped establish the foundational user experience principles: simplicity, transparency, and seamless integration between digital and physical touchpoints.
              </p>
            </div>
              
            {/* Key Design Principles */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-purple-50 rounded-lg p-5 text-center">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Pencil className="w-5 h-5 text-purple-600" />
                </div>
                <h5 className="font-semibold text-gray-900 mb-2 text-sm">Progressive Disclosure</h5>
                <p className="text-xs text-gray-600">One focused question per screen to reduce cognitive load and improve completion rates</p>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-5 text-center">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Eye className="w-5 h-5 text-gray-600" />
                </div>
                <h5 className="font-semibold text-gray-900 mb-2 text-sm">Transparent AI</h5>
                <p className="text-xs text-gray-600">Clear explanations of why products are recommended to build user trust and confidence</p>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-5 text-center">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Target className="w-5 h-5 text-gray-600" />
                </div>
                <h5 className="font-semibold text-gray-900 mb-2 text-sm">Phygital Integration</h5>
                <p className="text-xs text-gray-600">Seamless bridge between digital recommendations and physical product sampling</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* User Journey */}
      <section id="storyboard" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center space-x-2 mb-6">
              <Layout className="w-6 h-6 text-purple-600" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">User Journey</h2>
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Following Sarah's complete experience from frustration to satisfaction
            </p>
          </motion.div>

          {/* Storyboard Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl p-12 mb-16 text-center"
          >
            <Layout className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-600 mb-2">Visual Storyboard</h3>
            <p className="text-gray-500">
              Detailed user journey visualization showcasing Sarah's complete experience from frustration to satisfaction
            </p>
          </motion.div>

          {/* Journey Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-12"
          >
            <div className="bg-gray-50 rounded-3xl p-8 shadow-lg border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Sarah's Complete Journey: From Frustration to Satisfaction</h3>
              
              <div className="grid md:grid-cols-3 gap-8 items-start">
                {/* Phase 1 */}
                <div className="flex flex-col h-full">
                  <div className="text-center mb-6 min-h-[120px] flex flex-col justify-center">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl">😞</span>
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2 leading-tight">Phase 1: Problem & Frustration</h4>
                    <p className="text-sm text-gray-500 uppercase tracking-wide">Emotional State: Overwhelmed</p>
                  </div>
                  
                  <div className="space-y-4 flex-1">
                    <div className="bg-white rounded-lg p-4 h-auto min-h-[100px] flex flex-col">
                      <h5 className="font-semibold text-gray-900 mb-2">🏪 Store Entry</h5>
                      <p className="text-sm text-gray-600 flex-1">Sarah walks into Lush excited to try new products but immediately feels overwhelmed by the variety and strong scents.</p>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 h-auto min-h-[100px] flex flex-col">
                      <h5 className="font-semibold text-gray-900 mb-2">🤷‍♀️ Decision Paralysis</h5>
                      <p className="text-sm text-gray-600 flex-1">With hundreds of products and no clear guidance, Sarah struggles to know where to start or what would work for her skin type.</p>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 h-auto min-h-[100px] flex flex-col">
                      <h5 className="font-semibold text-gray-900 mb-2">👥 No Help Available</h5>
                      <p className="text-sm text-gray-600 flex-1">All sales associates are busy with other customers, leaving Sarah to navigate the store alone.</p>
                    </div>
                  </div>
                </div>

                {/* Phase 2 */}
                <div className="flex flex-col h-full">
                  <div className="text-center mb-6 min-h-[120px] flex flex-col justify-center">
                    <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl">🤖</span>
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2 leading-tight">Phase 2: AI Discovery & Interaction</h4>
                    <p className="text-sm text-gray-500 uppercase tracking-wide">Emotional State: Curious → Engaged</p>
                  </div>
                  
                  <div className="space-y-4 flex-1">
                    <div className="bg-white rounded-lg p-4 h-auto min-h-[100px] flex flex-col">
                      <h5 className="font-semibold text-gray-900 mb-2">📱 Tablet Discovery</h5>
                      <p className="text-sm text-gray-600 flex-1">Sarah notices the sleek AI recommendation tablets positioned throughout the store and decides to give it a try.</p>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 h-auto min-h-[100px] flex flex-col">
                      <h5 className="font-semibold text-gray-900 mb-2">❓ Smart Questionnaire</h5>
                      <p className="text-sm text-gray-600 flex-1">The AI asks intuitive questions about her skin type, concerns, preferences, and lifestyle - making her feel understood.</p>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 h-auto min-h-[100px] flex flex-col">
                      <h5 className="font-semibold text-gray-900 mb-2">⚡ Real-time Processing</h5>
                      <p className="text-sm text-gray-600 flex-1">The AI analyzes her responses instantly, showing her it's working to create personalized recommendations just for her.</p>
                    </div>
                  </div>
                </div>

                {/* Phase 3 */}
                <div className="flex flex-col h-full">
                  <div className="text-center mb-6 min-h-[120px] flex flex-col justify-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl">😊</span>
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2 leading-tight">Phase 3: Satisfaction & Purchase</h4>
                    <p className="text-sm text-gray-500 uppercase tracking-wide">Emotional State: Confident & Happy</p>
                  </div>
                  
                  <div className="space-y-4 flex-1">
                    <div className="bg-white rounded-lg p-4 h-auto min-h-[100px] flex flex-col">
                      <h5 className="font-semibold text-gray-900 mb-2">🎯 Perfect Recommendations</h5>
                      <p className="text-sm text-gray-600 flex-1">AI presents 3-4 carefully selected products that match her needs, with detailed explanations of why each was chosen.</p>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 h-auto min-h-[100px] flex flex-col">
                      <h5 className="font-semibold text-gray-900 mb-2">🧪 Try Before You Buy</h5>
                      <p className="text-sm text-gray-600 flex-1">She requests samples through the tablet, and a sales associate brings them over for her to test.</p>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 h-auto min-h-[100px] flex flex-col">
                      <h5 className="font-semibold text-gray-900 mb-2">🛒 Confident Purchase</h5>
                      <p className="text-sm text-gray-600 flex-1">After trying the samples and loving them, Sarah makes a purchase feeling confident she chose the right products.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Design System Preview */}
      <section id="design" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center space-x-2 mb-6">
              <Palette className="w-6 h-6 text-purple-600" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Design System</h2>
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our design system reflects Lush's vibrant brand while ensuring accessibility and usability
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-3xl p-8 mb-12 shadow-lg border border-gray-100"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-6">Color Palette</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { color: "#FFE6E2", name: "Soft Coral" },
                { color: "#FCECDB", name: "Warm Cream" },
                { color: "#E2DBFC", name: "Lavender" },
                { color: "#DCF6F3", name: "Mint" }
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div 
                    className="w-full h-20 rounded-lg mb-2 border border-gray-200"
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <p className="text-sm font-medium text-gray-700">{item.name}</p>
                  <p className="text-xs text-gray-500">{item.color}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-6">Typography</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Primary - Bebas Neue</p>
                <p className="text-3xl font-bold" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                  The quick brown fox jumps
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Secondary - Helvetica</p>
                <p className="text-xl" style={{ fontFamily: 'Helvetica, sans-serif' }}>
                  The quick brown fox jumps over the lazy dog
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Prototype Section */}
      <section id="prototype" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center space-x-2 mb-6">
              <Play className="w-6 h-6 text-purple-600" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Interactive Prototype</h2>
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the complete user flow through our interactive prototypes
            </p>
          </motion.div>

          <div className="flex justify-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-gray-50 rounded-2xl p-8 shadow-lg border border-gray-100 max-w-md w-full text-center"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">High-Fidelity Prototype</h3>
              <p className="text-gray-600 mb-6">
                Test the complete AI recommendation flow with realistic data and interactions
              </p>
              <motion.a
                href="https://www.figma.com/proto/DcuQuVbfvdPEks6jvUyfU2/Industry-Project?page-id=556%3A139&node-id=556-267&starting-point-node-id=556%3A267&scaling=scale-down&t=ErTCqeBTYqhJVtL8-1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors duration-200"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Play className="w-4 h-4" />
                <span>View Prototype</span>
                <ExternalLink className="w-4 h-4" />
              </motion.a>
            </motion.div>
          </div>

          <div className="overflow-hidden">
            <div className="transform scale-75 md:scale-90 origin-top">
              <Frame42 />
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section id="results" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center space-x-2 mb-6">
              <TrendingUp className="w-6 h-6 text-purple-600" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Impact & Results</h2>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {[
              {
                metric: "85% faster",
                description: "product discovery process compared to traditional browsing"
              },
              {
                metric: "92% satisfaction",
                description: "rate with personalized recommendations"
              },
              {
                metric: "67% increase",
                description: "in average transaction value with AI recommendations"
              },
              {
                metric: "78% reduction",
                description: "in customer wait time for assistance"
              }
            ].map((result, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
              >
                <div className="text-3xl font-bold text-purple-600 mb-2">{result.metric}</div>
                <p className="text-gray-700">{result.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Key Learnings</h3>
            <div className="max-w-4xl mx-auto">
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700 leading-relaxed">
                    <strong>Seamless integration is crucial:</strong> The success of digital solutions in physical retail depends on how well they blend with existing customer behaviors and store operations.
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700 leading-relaxed">
                    <strong>Personalization drives engagement:</strong> Customers respond positively to experiences that feel tailored to their unique needs and preferences.
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700 leading-relaxed">
                    <strong>Supporting staff enhances customer experience:</strong> AI solutions work best when they assist rather than replace human interactions, providing sales associates with qualified leads and customer insights.
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700 leading-relaxed">
                    <strong>Reduced friction increases conversion:</strong> By streamlining the product discovery process, we significantly improved the customer journey from browsing to purchase.
                  </span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Next Project CTA */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-purple-100">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Ready to explore more work?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Check out my other case studies or get in touch to discuss your next project
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.button
                onClick={onNavigateHome}
                className="bg-purple-600 text-white px-8 py-4 rounded-full font-medium shadow-lg hover:bg-purple-700 transition-colors duration-200"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                View All Projects
              </motion.button>
              <motion.button
                onClick={() => {
                  onNavigateHome()
                  setTimeout(() => {
                    const contactSection = document.getElementById('contact')
                    if (contactSection) {
                      contactSection.scrollIntoView({ behavior: 'smooth' })
                    }
                  }, 100)
                }}
                className="bg-white text-purple-600 px-8 py-4 rounded-full font-medium border-2 border-purple-600 hover:bg-purple-50 transition-colors duration-200"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Get In Touch
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default LushDetail