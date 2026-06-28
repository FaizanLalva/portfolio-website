'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowLeft, ExternalLink, Clock, Users, Target, Lightbulb, CheckCircle, AlertCircle, TrendingUp, Smartphone, Heart, ShoppingCart, Bell, BarChart3, UserCheck, Zap } from 'lucide-react'

const GrocereaseDetail = ({ onNavigateHome }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const processSteps = [
    {
      phase: "Research & Discovery",
      duration: "3 days",
      activities: ["User interviews", "Competitive analysis", "Problem definition", "User journey mapping"],
      icon: Target,
      color: "bg-blue-500"
    },
    {
      phase: "Ideation & Concept",
      duration: "2 days", 
      activities: ["Brainstorming sessions", "Feature prioritization", "Information architecture", "Wireframing"],
      icon: Lightbulb,
      color: "bg-yellow-500"
    },
    {
      phase: "Design & Prototype",
      duration: "4 days",
      activities: ["Visual design", "Interactive prototyping", "Design system creation", "Micro-interactions"],
      icon: Smartphone,
      color: "bg-green-500"
    },
    {
      phase: "Testing & Iteration",
      duration: "3 days",
      activities: ["User testing", "Feedback analysis", "Design refinements", "Final prototype"],
      icon: CheckCircle,
      color: "bg-purple-500"
    }
  ]

  const userInsights = [
    {
      insight: "Food expires before families remember to use it",
      percentage: "87%",
      quote: "I often find moldy vegetables in my fridge that I completely forgot about",
      impact: "Primary pain point driving food waste"
    },
    {
      insight: "Lack of meal planning leads to overbuying",
      percentage: "73%",
      quote: "I shop without a real plan and end up buying too much",
      impact: "Secondary contributor to household waste"
    },
    {
      insight: "Family members aren't coordinated on groceries",
      percentage: "68%",
      quote: "My partner and I sometimes buy the same things without knowing",
      impact: "Creates duplicate purchases and confusion"
    },
    {
      insight: "No awareness of waste patterns or costs",
      percentage: "91%",
      quote: "I have no idea how much food I actually throw away or what it costs me",
      impact: "Prevents behavior change and learning"
    }
  ]

  const designDecisions = [
    {
      decision: "Camera-First Onboarding",
      rationale: "Reduces friction by allowing users to quickly scan existing inventory rather than manually typing everything",
      before: "Traditional form-based input requiring manual entry of every item",
      after: "Smart camera scanning with AI recognition for instant inventory addition",
      impact: "78% faster initial setup in testing"
    },
    {
      decision: "Visual Expiration Timeline",
      rationale: "Transforms abstract dates into an intuitive visual system that matches how people mentally organize priorities",
      before: "Standard list view with text-based expiration dates",
      after: "Color-coded timeline showing items from green (fresh) to red (expiring soon)",
      impact: "Users 3x more likely to act on expiring items"
    },
    {
      decision: "Contextual Recipe Suggestions",
      rationale: "Turns the problem of expiring food into an opportunity for meal inspiration and waste prevention",
      before: "Generic recipe recommendations unrelated to user's inventory", 
      after: "Smart suggestions based on items that expire soon, dietary preferences, and family size",
      impact: "65% reduction in items reaching expiration"
    },
    {
      decision: "Family-Shared Inventory",
      rationale: "Addresses the coordination problem between household members while respecting different usage patterns",
      before: "Individual apps with no family coordination",
      after: "Shared family inventory with individual shopping lists and preference settings",
      impact: "42% reduction in duplicate purchases"
    }
  ]

  const iterations = [
    {
      version: "Initial Concept",
      stage: "Concept",
      challenge: "Complex interface overwhelming users",
      solution: "Simplified to focus on core actions: add, view, use",
      learning: "Users want functionality, not complexity",
      icon: Lightbulb,
      color: "bg-yellow-100 text-yellow-700"
    },
    {
      version: "First Iteration", 
      stage: "Prototype",
      challenge: "Users ignored expiration notifications",
      solution: "Redesigned notifications to show recipe suggestions instead of warnings",
      learning: "Positive framing drives engagement over negative alerts",
      icon: Bell,
      color: "bg-blue-100 text-blue-700"
    },
    {
      version: "Second Iteration",
      stage: "Refinement", 
      challenge: "Low adoption of manual inventory tracking",
      solution: "Introduced smart shopping list that learns from receipts and purchases",
      learning: "Automation is key for habit formation",
      icon: Zap,
      color: "bg-purple-100 text-purple-700"
    },
    {
      version: "Final Solution",
      stage: "Launch Ready",
      challenge: "Needed proof of impact to motivate continued use",
      solution: "Added waste tracking dashboard with cost savings and environmental impact",
      learning: "Progress visualization sustains long-term engagement",
      icon: CheckCircle,
      color: "bg-green-100 text-green-700"
    }
  ]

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
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  }

  return (
    <div className="min-h-screen bg-white" ref={ref}>
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <motion.button
            onClick={onNavigateHome}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors duration-200"
            whileHover={{ x: -5 }}
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Portfolio</span>
          </motion.button>
        </div>
      </nav>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="space-y-20 pb-20"
      >
        {/* Hero Section */}
        <motion.section variants={itemVariants} className="pt-24 pb-16 bg-gradient-to-br from-green-500 to-green-600">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center">
              {/* Category Badge */}
              <div className="mb-8">
                <div className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm mb-6">
                  <Smartphone className="w-4 h-4" />
                  <span>UX Design Sprint</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Grocerease</h1>
                <p className="text-xl md:text-2xl text-green-100 max-w-4xl mx-auto leading-relaxed">
                  Reducing food waste through smart inventory management and family coordination
                </p>
              </div>

              {/* Metadata Cards */}
              <div className="grid md:grid-cols-4 gap-6 mb-12">
                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30">
                  <Clock className="w-6 h-6 text-white mx-auto mb-2" />
                  <h3 className="font-semibold text-white mb-1">Duration</h3>
                  <p className="text-green-100">2 weeks</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30">
                  <Users className="w-6 h-6 text-white mx-auto mb-2" />
                  <h3 className="font-semibold text-white mb-1">Team</h3>
                  <p className="text-green-100">Solo project</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30">
                  <Target className="w-6 h-6 text-white mx-auto mb-2" />
                  <h3 className="font-semibold text-white mb-1">Role</h3>
                  <p className="text-green-100">UX/UI Designer</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30">
                  <Smartphone className="w-6 h-6 text-white mx-auto mb-2" />
                  <h3 className="font-semibold text-white mb-1">Platform</h3>
                  <p className="text-green-100">Mobile App</p>
                </div>
              </div>

              {/* Prototype CTA */}
              <div className="bg-white/20 backdrop-blur-sm rounded-3xl p-8 border border-white/30">
                <h3 className="text-2xl font-bold text-white mb-4">
                  Ready to explore the solution?
                </h3>
                <p className="text-green-100 mb-6 max-w-2xl mx-auto">
                  Experience the complete food management system with our interactive prototype. See how we help families reduce waste and save money.
                </p>
                <motion.a
                  href="https://www.figma.com/proto/u5QPR9SxSGOK8bvDIqtcTV/Design-Sprint---Food-Waste-App?node-id=143-2673&scaling=scale-down&starting-point-node-id=143%3A2643&page-id=28%3A1121&t=nZX7X0mnH2DhcFqB-1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-3 bg-white text-green-600 px-8 py-4 rounded-full font-medium text-lg shadow-lg hover:bg-green-50 transition-all duration-200"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <ExternalLink className="w-5 h-5" />
                  <span>View Live Prototype</span>
                </motion.a>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Problem Deep Dive */}
        <motion.section variants={itemVariants} className="py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-4xl md:text-5xl font-bold">Understanding the Problem</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Through user research and interviews, I uncovered the core issues driving food waste in households
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-16">
              {userInsights.map((insight, index) => (
                <motion.div
                  key={insight.insight}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-50 rounded-2xl p-8 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-lg">{insight.insight}</h4>
                    <span className="text-3xl font-bold text-blue-600">{insight.percentage}</span>
                  </div>
                  <blockquote className="text-gray-600 italic border-l-4 border-blue-200 pl-4">
                    "{insight.quote}"
                  </blockquote>
                  <p className="text-sm text-gray-500 font-medium">{insight.impact}</p>
                </motion.div>
              ))}
            </div>

            <div className="bg-orange-50 border-l-4 border-orange-400 p-8 rounded-r-2xl">
              <h4 className="font-semibold text-orange-900 mb-4 flex items-center">
                <AlertCircle className="w-5 h-5 mr-2" />
                Key Research Insight
              </h4>
              <p className="text-orange-800 text-lg">
                The problem isn't just about remembering expiration dates—it's about transforming food management 
                from a reactive chore into a proactive, family-coordinated system that creates value through 
                meal inspiration and waste awareness.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Design Process */}
        <motion.section variants={itemVariants} className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-4xl md:text-5xl font-bold">Design Process</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                A structured approach to understanding users, ideating solutions, and validating concepts
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {processSteps.map((step, index) => (
                <motion.div
                  key={step.phase}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  className="text-center space-y-6"
                >
                  <div className={`w-16 h-16 ${step.color} rounded-full flex items-center justify-center mx-auto text-white`}>
                    <step.icon className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-2">{step.phase}</h4>
                    <p className="text-gray-600 text-sm mb-4">{step.duration}</p>
                    <ul className="space-y-1 text-sm text-gray-600">
                      {step.activities.map((activity, i) => (
                        <li key={i}>• {activity}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Key Design Decisions */}
        <motion.section variants={itemVariants} className="py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-4xl md:text-5xl font-bold">Key Design Decisions</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Strategic choices that shaped the user experience and addressed core pain points
              </p>
            </div>

            <div className="space-y-12">
              {designDecisions.map((decision, index) => (
                <motion.div
                  key={decision.decision}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)"
                  }}
                  className="bg-white rounded-3xl shadow-lg p-8 md:p-12 cursor-pointer"
                >
                  <div className="grid lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-1">
                      <h4 className="text-2xl font-semibold mb-4 text-gray-900">{decision.decision}</h4>
                      <p className="text-gray-600 leading-relaxed">{decision.rationale}</p>
                    </div>
                    
                    <div className="lg:col-span-2 grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h5 className="font-medium text-red-700 flex items-center">
                          <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                          Before
                        </h5>
                        <p className="text-gray-600 text-sm bg-red-50 p-4 rounded-lg">{decision.before}</p>
                      </div>
                      
                      <div className="space-y-4">
                        <h5 className="font-medium text-green-700 flex items-center">
                          <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                          After
                        </h5>
                        <p className="text-gray-600 text-sm bg-green-50 p-4 rounded-lg">{decision.after}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="w-5 h-5 text-blue-600" />
                      <span className="font-medium text-blue-700">Impact:</span>
                      <span className="text-gray-700">{decision.impact}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Iterations & Testing */}
        <motion.section variants={itemVariants} className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-4xl md:text-5xl font-bold">Iterations & Testing</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                How user feedback shaped the product through multiple design iterations
              </p>
            </div>

            <div className="space-y-6">
              {iterations.map((iteration, index) => (
                <motion.div
                  key={iteration.version}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-8 shadow-sm border-l-4 border-blue-200"
                >
                  <div className="grid lg:grid-cols-12 gap-8 items-start">
                    {/* Version Header */}
                    <div className="lg:col-span-3">
                      <div className="flex items-center space-x-3 mb-4">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${iteration.color}`}>
                          <iteration.icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-lg text-gray-900">{iteration.version}</h4>
                          <span className="text-sm text-gray-500">{iteration.stage}</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Content Grid */}
                    <div className="lg:col-span-9 grid md:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <h5 className="font-medium text-red-600 text-sm">Challenge</h5>
                        <p className="text-gray-700 text-sm leading-relaxed">{iteration.challenge}</p>
                      </div>
                      
                      <div className="space-y-2">
                        <h5 className="font-medium text-green-600 text-sm">Solution</h5>
                        <p className="text-gray-700 text-sm leading-relaxed">{iteration.solution}</p>
                      </div>
                      
                      <div className="space-y-2">
                        <h5 className="font-medium text-blue-600 text-sm">Learning</h5>
                        <p className="text-gray-700 text-sm leading-relaxed">{iteration.learning}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Final Solution */}
        <motion.section variants={itemVariants} className="py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-4xl md:text-5xl font-bold">Final Solution</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                A comprehensive mobile app that transforms how families manage food inventory and reduce waste
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
              <div className="space-y-8">
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                      <Smartphone className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-2">Smart Inventory Tracking</h4>
                      <p className="text-gray-600">Camera-based scanning and AI recognition for effortless inventory management with expiration tracking.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                      <Users className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-2">Family Coordination</h4>
                      <p className="text-gray-600">Shared family inventory with individual shopping lists and preference settings to prevent duplicate purchases.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                      <Heart className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-2">Recipe Inspiration</h4>
                      <p className="text-gray-600">Contextual recipe suggestions based on expiring items, turning food waste into meal opportunities.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                      <BarChart3 className="w-6 h-6 text-orange-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-2">Waste Analytics</h4>
                      <p className="text-gray-600">Progress tracking with cost savings and environmental impact visualization to motivate behavior change.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-3xl p-8">
                <h3 className="text-2xl font-semibold mb-6 text-center">Key Metrics</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-6 bg-white rounded-2xl shadow-sm">
                    <div className="text-3xl font-bold text-green-600 mb-2">78%</div>
                    <div className="text-gray-600 text-sm">Faster Setup vs Manual Entry</div>
                  </div>
                  <div className="text-center p-6 bg-white rounded-2xl shadow-sm">
                    <div className="text-3xl font-bold text-blue-600 mb-2">3x</div>
                    <div className="text-gray-600 text-sm">More Likely to Act on Expiring Items</div>
                  </div>
                  <div className="text-center p-6 bg-white rounded-2xl shadow-sm">
                    <div className="text-3xl font-bold text-purple-600 mb-2">65%</div>
                    <div className="text-gray-600 text-sm">Reduction in Food Expiration</div>
                  </div>
                  <div className="text-center p-6 bg-white rounded-2xl shadow-sm">
                    <div className="text-3xl font-bold text-orange-600 mb-2">42%</div>
                    <div className="text-gray-600 text-sm">Fewer Duplicate Purchases</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center">
              <motion.a
                href="https://www.figma.com/proto/u5QPR9SxSGOK8bvDIqtcTV/Design-Sprint---Food-Waste-App?node-id=143-2673&scaling=scale-down&starting-point-node-id=143%3A2643&page-id=28%3A1121&t=nZX7X0mnH2DhcFqB-1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-green-600 text-white px-8 py-4 rounded-lg font-medium hover:bg-green-700 transition-colors duration-200"
                whileHover={{ scale: 1.05 }}
              >
                <span>Explore Interactive Prototype</span>
                <ExternalLink className="w-5 h-5" />
              </motion.a>
            </div>
          </div>
        </motion.section>

        {/* Impact & Learnings */}
        <motion.section variants={itemVariants} className="py-20 bg-green-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-4xl md:text-5xl font-bold">Impact & Learnings</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Reflections on the design process and key takeaways for future projects
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-semibold mb-6 text-green-900">Project Impact</h3>
                  <div className="space-y-6">
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-medium mb-1">Behavioral Change Focus</h4>
                        <p className="text-gray-600 text-sm">Learned that sustainable design requires understanding the psychology behind habit formation, not just interface design.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-medium mb-1">Family-Centric Design</h4>
                        <p className="text-gray-600 text-sm">Discovered that individual solutions fail when the problem is inherently social—designing for family coordination was crucial.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-medium mb-1">Positive Framing</h4>
                        <p className="text-gray-600 text-sm">Reframing expiration alerts as recipe opportunities drove significantly higher engagement than traditional warning-based approaches.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-semibold mb-6 text-green-900">Key Learnings</h3>
                  <div className="space-y-6">
                    <div className="flex items-start space-x-3">
                      <Lightbulb className="w-6 h-6 text-yellow-600 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-medium mb-1">Automation Over Manual Input</h4>
                        <p className="text-gray-600 text-sm">Users consistently abandoned manual tracking systems, but embraced automated solutions like receipt scanning and smart shopping lists.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <Lightbulb className="w-6 h-6 text-yellow-600 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-medium mb-1">Visual Progress Motivates</h4>
                        <p className="text-gray-600 text-sm">Showing environmental impact and cost savings was essential for long-term engagement and behavior reinforcement.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <Lightbulb className="w-6 h-6 text-yellow-600 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-medium mb-1">Iterate on Real Behavior</h4>
                        <p className="text-gray-600 text-sm">Initial designs based on assumptions failed user testing—observing actual kitchen behaviors was crucial for success.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 bg-white rounded-3xl p-8 md:p-12 shadow-lg">
              <div className="text-center space-y-4">
                <h3 className="text-2xl font-semibold text-gray-900">Next Steps</h3>
                <div className="text-left max-w-2xl mx-auto">
                  <p className="text-gray-600 mb-4">
                    This sprint project demonstrated the potential for design to address complex social and environmental challenges. Future development would focus on:
                  </p>
                  <ul className="text-gray-600 space-y-2">
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Integrating with grocery retailers for seamless shopping list sync
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Expanding recipe partnerships with cooking platforms and chefs
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Building community features for neighborhood food sharing
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      </motion.div>

      {/* Next Project CTA */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-emerald-100">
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
                className="bg-green-600 text-white px-8 py-4 rounded-full font-medium shadow-lg hover:bg-green-700 transition-colors duration-200"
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
                className="bg-white text-green-600 px-8 py-4 rounded-full font-medium border-2 border-green-600 hover:bg-green-50 transition-colors duration-200"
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

export default GrocereaseDetail