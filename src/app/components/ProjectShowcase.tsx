import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink, Clock, Users, Target, Smartphone, Heart, ShoppingCart, Recycle, TrendingUp, Zap, Eye, Lightbulb, TestTube, Maximize2 } from 'lucide-react'
import svgPathsGrocerease from '../imports/svg-olvy9pkhx9'
import curalinkLogo from 'figma:asset/6caca905d41770e9c4985d95067bf18d70a4a3cb.png'
import lushMockup from 'figma:asset/c82822b40ab451b288038226a539945db3400fa1.png'
import lushLogo from 'figma:asset/67c5950f01f7ebd405c9463e543b552a10f11d1b.png'

const ProjectShowcase = ({ onNavigateToProject }) => {
  const [selectedProject, setSelectedProject] = useState(null)
  const [activeCuralinkSection, setActiveCuralinkSection] = useState('overview')

  const projects = [
    {
      id: 'curalink',
      title: 'Curalink',
      category: 'Healthcare Platform Design',
      description: 'Reducing isolation in cancer treatment through peer connection and emotional support',
      image: '/api/placeholder/400/300',
      color: 'from-orange-500 to-red-500',
      accent: 'orange-600',
      icon: Heart,
      duration: '3 months',
      role: 'UX Researcher & Designer',
      team: 'Personal Project'
    },
    {
      id: 'lush',
      title: 'Lush AI',
      category: 'In-Store Experience Design',
      description: 'AI-powered in-store recommendation system helping customers discover personalized products',
      image: '/api/placeholder/400/300',
      color: 'from-purple-800 via-purple-500 to-pink-500',
      accent: 'purple-600',
      icon: Zap,
      duration: '3 day sprint',
      role: 'UX/UI Designer',
      team: '2 designers',
      challenge: 'Lush customers feel overwhelmed by product variety and limited sales associate availability. 91% of consumers prefer personalized recommendations, but traditional retail lacks efficient personalization.',
      solution: 'An AI-powered tablet system that guides customers through personalized questionnaires, provides tailored product recommendations, enables in-store sampling, and integrates with checkout and sales associates.',
      impact: [
        '85% faster product discovery',
        '92% satisfaction with recommendations',
        '67% increase in transaction value',
        '78% reduction in wait time'
      ],
      features: [
        'Personalized questionnaire system',
        'AI-powered recommendations',
        'In-store sampling integration',
        'Sales associate notifications'
      ]
    },
    {
      id: 'grocerease',
      title: 'Grocerease',
      category: 'UX Design Sprint',
      description: 'Reducing food waste through smart inventory management and family coordination',
      image: '/api/placeholder/400/300',
      color: 'from-green-500 to-emerald-600',
      accent: 'green-600',
      icon: ShoppingCart,
      duration: '2 weeks',
      role: 'UX/UI Designer',
      team: 'Solo project',
      challenge: '40% of food produced in North America is wasted, costing the average household $1,866 annually. Families struggle with inventory awareness, coordination, and remembering expiration dates.',
      solution: 'A mobile app that transforms food management from a reactive chore into a proactive, family-coordinated system through smart inventory tracking, recipe suggestions, and waste analytics.',
      impact: [
        '78% faster setup vs manual entry',
        '3x more likely to act on expiring items',
        '65% reduction in food expiration',
        '42% fewer duplicate purchases'
      ],
      features: [
        'Camera-based inventory scanning',
        'Family coordination system',
        'Contextual recipe suggestions',
        'Waste tracking dashboard'
      ]
    }
  ]

  const curalinkSections = [
    {
      id: 'overview',
      title: 'Overview',
      icon: Eye,
      content: 'A personal research project exploring how digital tools can reduce isolation during cancer treatment. Through 7 patient interviews, I discovered that emotional support mattered more than symptom tracking.'
    },
    {
      id: 'approach',
      title: 'Design Approach',
      icon: Target,
      content: 'This case study demonstrates my iterative design thinking showing how I evolved from presenting design outputs to focusing on research impact and strategic problem-solving.'
    },
    {
      id: 'principles',
      title: 'Design Principles',
      icon: Lightbulb,
      content: 'Guided by three core principles: RESILIENT (supporting patients through challenges), BONDING (fostering connections), and UPLIFTING (maintaining hope and positivity).'
    },
    {
      id: 'impact',
      title: 'Key Insight',
      icon: TestTube,
      content: '5 out of 7 participants ranked peer connection higher than symptom tracking, leading to a fundamental pivot in the product strategy.'
    }
  ]

  const openModal = (project) => {
    setSelectedProject(project)
  }

  const closeModal = () => {
    setSelectedProject(null)
  }

  const navigateToDetailPage = (projectId) => {
    closeModal()
    onNavigateToProject(projectId)
  }

  const curalinkProject = projects[0] // Curalink is now first

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          
          <h2 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>Things I've grown</h2>
          <p className="text-gray-400 max-w-xl">Each project started as a seed of curiosity, here's what bloomed.</p>
        </motion.div>

        {/* Featured Project - Curalink (Horizontal Layout) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="grid md:grid-cols-2 gap-8">
            <div className="md:col-span-2 bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
              <div className="p-8 lg:p-12">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center px-4 py-2 rounded-full bg-teal-50 text-teal-700 border border-teal-200">
                      Featured Case Study
                    </span>
                    <span className="inline-flex items-center px-4 py-2 rounded-full bg-gray-50 text-gray-700 border border-gray-200">
                      {curalinkProject.category}
                    </span>
                  </div>
                  <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden">
                    <img src={curalinkLogo} alt="Curalink Logo" className="w-full h-full object-cover" />
                  </div>
                </div>
                
                <div className="mb-10">
                  <h3 className="text-3xl lg:text-4xl font-bold mb-4 text-gray-900">
                    {curalinkProject.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-lg max-w-4xl">
                    {curalinkProject.description}
                  </p>
                </div>

                {/* Navigation Sections */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                  {curalinkSections.map((section) => (
                    <motion.button
                      key={section.id}
                      onClick={() => setActiveCuralinkSection(section.id)}
                      className={`p-5 rounded-xl text-left transition-all duration-200 border ${
                        activeCuralinkSection === section.id
                          ? 'bg-gradient-to-r from-slate-700 via-teal-700 to-emerald-600 text-white shadow-lg border-teal-600'
                          : 'bg-white text-gray-700 hover:bg-gray-50 border-gray-200 hover:border-gray-300'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <section.icon className={`w-6 h-6 mb-3 ${
                        activeCuralinkSection === section.id ? 'text-white' : 'text-teal-600'
                      }`} />
                      <div className={`font-medium leading-tight ${
                        activeCuralinkSection === section.id ? 'text-white' : 'text-gray-900'
                      }`}>
                        {section.title}
                      </div>
                    </motion.button>
                  ))}
                </div>

                {/* Active Section Content */}
                <motion.div
                  key={activeCuralinkSection}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mb-10"
                >
                  {activeCuralinkSection === 'principles' ? (
                    /* Design Principles Visual Display */
                    <div className="space-y-6">
                      {/* Text Content */}
                      <div className="p-6 bg-gray-50 rounded-xl">
                        <p className="text-gray-600 leading-relaxed max-w-4xl">
                          {curalinkSections.find(section => section.id === activeCuralinkSection)?.content}
                        </p>
                      </div>

                      {/* Design Principles Grid */}
                      <div className="grid md:grid-cols-3 gap-4">
                        <motion.div
                          className="bg-gradient-to-br from-teal-500 to-teal-600 p-6 rounded-2xl text-white shadow-lg"
                          whileHover={{ scale: 1.02 }}
                        >
                          <div className="text-center">
                            <div className="text-2xl font-bold mb-2 tracking-wide">RESILIENT</div>
                            <div className="text-sm text-teal-100">Supporting through challenges</div>
                          </div>
                        </motion.div>

                        <motion.div
                          className="bg-gradient-to-br from-pink-500 to-rose-500 p-6 rounded-2xl text-white shadow-lg"
                          whileHover={{ scale: 1.02 }}
                        >
                          <div className="text-center">
                            <div className="text-2xl font-bold mb-2 tracking-wide">BONDING</div>
                            <div className="text-sm text-pink-100">Fostering connections</div>
                          </div>
                        </motion.div>

                        <motion.div
                          className="bg-gradient-to-br from-orange-400 to-orange-500 p-6 rounded-2xl text-white shadow-lg"
                          whileHover={{ scale: 1.02 }}
                        >
                          <div className="text-center">
                            <div className="text-2xl font-bold mb-2 tracking-wide">UPLIFTING</div>
                            <div className="text-sm text-orange-100">Maintaining hope</div>
                          </div>
                        </motion.div>
                      </div>

                      {/* Color Palette */}
                      <div className="p-6 bg-gray-50 rounded-xl">
                        <h4 className="font-semibold text-gray-900 mb-4">Brand Colors</h4>
                        <div className="flex flex-wrap gap-3">
                          <div className="flex-1 min-w-[80px]">
                            <div className="h-16 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-lg shadow-md mb-2"></div>
                            <div className="text-xs text-gray-600 text-center">Primary</div>
                          </div>
                          <div className="flex-1 min-w-[80px]">
                            <div className="h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-md mb-2"></div>
                            <div className="text-xs text-gray-600 text-center">Support</div>
                          </div>
                          <div className="flex-1 min-w-[80px]">
                            <div className="h-16 bg-gradient-to-br from-pink-500 to-rose-500 rounded-lg shadow-md mb-2"></div>
                            <div className="text-xs text-gray-600 text-center">Accent</div>
                          </div>
                          <div className="flex-1 min-w-[80px]">
                            <div className="h-16 bg-gradient-to-br from-orange-400 to-coral-500 rounded-lg shadow-md mb-2"></div>
                            <div className="text-xs text-gray-600 text-center">Warm</div>
                          </div>
                        </div>
                      </div>

                      {/* Design Theme */}
                      <div className="p-6 bg-gradient-to-br from-blue-50 to-teal-50 rounded-xl border-2 border-teal-200">
                        <div className="flex items-center gap-4">
                          <div className="flex-shrink-0">
                            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md">
                              <span className="text-2xl">🌿</span>
                            </div>
                          </div>
                          <div className="flex-1">
                            <h4 className="font-bold text-gray-900 mb-1">Organic Design Theme</h4>
                            <p className="text-sm text-gray-600">Natural, calming aesthetics that evoke warmth and human connection</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Default Text Content */
                    <div className="p-6 bg-gray-50 rounded-xl">
                      <p className="text-gray-600 leading-relaxed max-w-4xl">
                        {curalinkSections.find(section => section.id === activeCuralinkSection)?.content}
                      </p>
                    </div>
                  )}
                </motion.div>

                {/* Meta Info & CTA */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                  <div className="flex items-center space-x-6 text-gray-500">
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-2" />
                      <span className="font-medium">{curalinkProject.duration}</span>
                    </span>
                    <span className="flex items-center">
                      <Users className="w-4 h-4 mr-2" />
                      <span className="font-medium">{curalinkProject.team}</span>
                    </span>
                  </div>

                  <motion.button
                    onClick={() => onNavigateToProject('curalink')}
                    className="bg-gradient-to-r from-slate-700 via-teal-700 to-emerald-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-slate-800 hover:via-teal-800 hover:to-emerald-700 transition-colors duration-200 flex items-center space-x-3 shadow-lg hover:shadow-xl"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>View Full Case Study</span>
                    <ExternalLink className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Other Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.slice(1).map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: (index + 1) * 0.2 }}
              className="group cursor-pointer h-full"
              onClick={() => openModal(project)}
            >
              <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform group-hover:-translate-y-2 h-full flex flex-col">
                {/* Image Section */}
                <div className={`${project.id === 'lush' ? 'h-80 bg-gray-50' : 'h-80 bg-gradient-to-br'} ${project.color} relative overflow-hidden`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    {project.id === 'grocerease' ? (
                      <div className="w-32 h-32 rounded-3xl bg-white/30 backdrop-blur-sm flex items-center justify-center p-3 shadow-lg">
                        <svg className="w-full h-8" viewBox="0 0 537 110" fill="none">
                          <g id="Vector">
                            <path d={svgPathsGrocerease.p3dc3000} fill="white" />
                            <path d={svgPathsGrocerease.p265d9e80} fill="white" />
                            <path d={svgPathsGrocerease.p68f8700} fill="white" />
                            <path d={svgPathsGrocerease.p15659a00} fill="white" />
                            <path d={svgPathsGrocerease.pfbb400} fill="white" />
                            <path d={svgPathsGrocerease.p8b90f00} fill="white" />
                            <path d={svgPathsGrocerease.p2205b400} fill="white" />
                            <path d={svgPathsGrocerease.p1c88d400} fill="white" />
                            <path d={svgPathsGrocerease.p267eedb2} fill="white" />
                            <path d={svgPathsGrocerease.p272c5380} fill="white" />
                            <path d={svgPathsGrocerease.p85ecfc0} fill="white" />
                          </g>
                        </svg>
                      </div>
                    ) : project.id === 'lush' ? (
                      /* Lush AI Professional Mockup - Clean Presentation */
                      <div className="w-full h-full flex items-center justify-center">
                        <img 
                          src={lushMockup} 
                          alt="Lush AI tablet mockup" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <project.icon className="w-20 h-20 text-white/20" />
                    )}
                  </div>
                  <div className={`${project.id === 'lush' ? 'absolute top-6 left-6' : 'absolute top-6 left-6'}`}>
                    <span className={`${project.id === 'lush' ? 'bg-gray-800 text-white' : 'bg-white/20 backdrop-blur-sm text-white'} px-3 py-1 rounded-full text-sm`}>
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-8 flex flex-col flex-1">
                  <h3 className={`text-2xl font-bold mb-3 transition-colors duration-200 ${
                    project.id === 'lush' ? 'group-hover:text-purple-700' : 'group-hover:text-green-600'
                  }`}>
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed flex-1">
                    {project.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {project.duration}
                      </span>
                      <span className="flex items-center">
                        <Users className="w-4 h-4 mr-1" />
                        {project.team}
                      </span>
                    </div>
                    
                    <motion.div
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-200 ${
                        project.id === 'lush' ? 'bg-gradient-to-br from-purple-600 to-pink-500' : `bg-${project.accent}`
                      }`}
                      whileHover={{ scale: 1.2 }}
                    >
                      <Maximize2 className="w-5 h-5" />
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className={`bg-gradient-to-br ${selectedProject.color} p-8 text-white relative`}>
                <button
                  onClick={closeModal}
                  className="absolute top-6 right-6 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors duration-200"
                >
                  <X className="w-5 h-5" />
                </button>
                
                <div className="flex items-start space-x-6">
                  <div className={`w-16 h-16 backdrop-blur-sm rounded-2xl flex items-center justify-center overflow-hidden ${selectedProject.id === 'lush' ? 'bg-white' : 'bg-white/20'}`}>
                    {selectedProject.id === 'lush' ? (
                      <img src={lushLogo} alt="Lush AI Logo" className="w-12 h-12 object-contain" />
                    ) : (
                      <selectedProject.icon className="w-8 h-8" />
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <h2 className="text-3xl font-bold mb-2">{selectedProject.title}</h2>
                    <p className="text-white/90 text-lg mb-4">{selectedProject.description}</p>
                    
                    <div className="flex flex-wrap gap-4 text-sm">
                      <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                        {selectedProject.duration}
                      </span>
                      <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                        {selectedProject.role}
                      </span>
                      <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                        {selectedProject.team}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 space-y-8">
                {/* Challenge */}
                <div>
                  <h3 className="text-2xl font-bold mb-4 flex items-center">
                    <Target className="w-6 h-6 mr-2 text-red-500" />
                    The Challenge
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {selectedProject.challenge}
                  </p>
                </div>

                {/* Solution */}
                <div>
                  <h3 className="text-2xl font-bold mb-4 flex items-center">
                    <Smartphone className="w-6 h-6 mr-2 text-blue-500" />
                    The Solution
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {selectedProject.solution}
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    {selectedProject.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                        <div className={`w-2 h-2 bg-${selectedProject.accent} rounded-full`}></div>
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Impact */}
                <div>
                  <h3 className="text-2xl font-bold mb-4 flex items-center">
                    <TrendingUp className="w-6 h-6 mr-2 text-green-500" />
                    Key Results
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {selectedProject.impact.map((metric, index) => (
                      <div key={index} className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
                        <span className="font-semibold text-green-800">{metric}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="pt-6 border-t border-gray-200">
                  <motion.button
                    onClick={() => navigateToDetailPage(selectedProject.id)}
                    className={`w-full ${selectedProject.id === 'lush' ? 'bg-gradient-to-r from-purple-700 via-purple-600 to-pink-500 hover:from-purple-800 hover:via-purple-700 hover:to-pink-600' : selectedProject.id === 'grocerease' ? 'bg-green-600 hover:bg-green-700' : 'bg-orange-600 hover:bg-orange-700'} text-white py-4 px-8 rounded-2xl font-semibold transition-colors duration-200 flex items-center justify-center space-x-2`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>View Full Case Study</span>
                    <ExternalLink className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default ProjectShowcase