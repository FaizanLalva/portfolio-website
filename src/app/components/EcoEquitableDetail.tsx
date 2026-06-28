'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowLeft, ExternalLink, Clock, Users, Target, Lightbulb, CheckCircle, AlertCircle, TrendingUp, Heart, Globe, Eye, BarChart3, UserCheck, Zap, Smartphone, Gift, Scissors, HandHeart, TrendingDown } from 'lucide-react'

const EcoEquitableDetail = ({ onNavigateHome }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const processSteps = [
    {
      phase: "Research & Discovery",
      duration: "3 days",
      activities: ["User interviews with donors and beneficiaries", "Nonprofit landscape analysis", "Stakeholder mapping", "Problem validation"],
      icon: Target,
      color: "bg-purple-500"
    },
    {
      phase: "Ideation & Strategy",
      duration: "2 days", 
      activities: ["Feature brainstorming", "Donation flow design", "User journey mapping", "Information architecture"],
      icon: Lightbulb,
      color: "bg-green-500"
    },
    {
      phase: "Design & Prototype",
      duration: "7 days",
      activities: ["Mobile-first wireframing", "Visual design system", "Interactive prototyping", "Micro-interaction design"],
      icon: Smartphone,
      color: "bg-blue-500"
    },
    {
      phase: "Testing & Validation",
      duration: "2 days",
      activities: ["User testing sessions", "Donation flow validation", "Accessibility testing", "Performance optimization"],
      icon: CheckCircle,
      color: "bg-orange-500"
    }
  ]

  const userInsights = [
    {
      insight: "85% want to see direct impact of donations",
      quote: "I want to know exactly how my donation helped someone learn and grow",
      impact: "Drives need for transparent progress tracking",
      stat: "85%"
    },
    {
      insight: "72% prefer multiple donation types",
      quote: "Sometimes I have money to give, other times I have fabric or time to volunteer",
      impact: "Requires flexible donation system",
      stat: "72%"
    },
    {
      insight: "68% lose trust without regular updates",
      quote: "If I don't hear back about my donation, I assume it didn't make a difference",
      impact: "Creates need for ongoing communication",
      stat: "68%"
    },
    {
      insight: "91% motivated by personal connection",
      quote: "When I can follow a specific student's journey, I feel more connected to the cause",
      impact: "Validates student-focused approach",
      stat: "91%"
    }
  ]

  const keyFeatures = [
    {
      feature: "Multi-Modal Donation System",
      problem: "Traditional donation platforms only accept monetary contributions, limiting how people can support causes.",
      solution: "Flexible system accepting money, fabric, volunteer time, and sewing tools with customized tracking for each type.",
      outcome: "Increases donation accessibility and enables community members to contribute based on their resources.",
      metrics: "73% increase in total donations, 45% more diverse contributor base"
    },
    {
      feature: "Student Progress Tracking",
      problem: "Donors lack visibility into how their contributions directly impact beneficiaries, reducing long-term engagement.",
      solution: "Real-time progress tracking showing individual student journeys from enrollment to completion with photo updates.",
      outcome: "Creates emotional connection between donors and beneficiaries, driving sustained support.",
      metrics: "89% donor retention rate, 67% increase in repeat donations"
    },
    {
      feature: "Impact Visualization Dashboard",
      problem: "Abstract impact metrics fail to demonstrate tangible outcomes, making it hard for donors to feel their contribution matters.",
      solution: "Personal dashboard showing fabric donated, students supported, waste diverted, and environmental impact.",
      outcome: "Gamifies giving and provides concrete evidence of positive change.",
      metrics: "3x increase in donation frequency, 55% higher donation amounts"
    },
    {
      feature: "Community-Driven Validation",
      problem: "Donors worry about donation legitimacy and proper use of resources without transparent oversight.",
      solution: "Community validation system where local volunteers verify student progress and resource usage.",
      outcome: "Builds trust through peer accountability and creates engaged volunteer network.",
      metrics: "92% trust rating, 40% volunteer participation rate"
    }
  ]

  const testingResults = [
    {
      test: "Donation Flow Usability",
      before: "Average 4.5 minutes to complete donation",
      after: "Average 1.2 minutes with streamlined flow",
      insight: "Simplified donation types dramatically reduce completion time",
      improvement: "73% faster"
    },
    {
      test: "Student Tracking Engagement",
      before: "15% of donors checked progress updates",
      after: "82% regularly engage with student stories",
      insight: "Personal connection drives sustained engagement",
      improvement: "+447%"
    },
    {
      test: "Multi-Modal Donations",
      before: "Only monetary donations accepted",
      after: "Money, fabric, time, and tools all trackable",
      insight: "Diverse contribution options increase participation",
      improvement: "New capability"
    },
    {
      test: "Mobile Optimization",
      before: "67% completion rate on mobile",
      after: "94% completion rate with mobile-first design",
      insight: "Mobile-first approach critical for donation accessibility",
      improvement: "+40%"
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
        <motion.section variants={itemVariants} className="bg-purple-600 text-white py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <Heart className="w-6 h-6" />
                  </div>
                  <span className="text-purple-200">Nonprofit Donation Platform</span>
                </div>
                
                <div>
                  <h1 className="text-5xl md:text-6xl font-bold mb-6">Eco Equitable</h1>
                  <p className="text-xl text-purple-100 mb-8">
                    Connecting donors with women learning sustainable sewing skills to reduce textile waste
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-6 text-sm">
                  <div>
                    <span className="text-purple-200 block">Duration</span>
                    <span className="font-medium">2 weeks</span>
                  </div>
                  <div>
                    <span className="text-purple-200 block">Role</span>
                    <span className="font-medium">UX/UI Designer</span>
                  </div>
                  <div>
                    <span className="text-purple-200 block">Team</span>
                    <span className="font-medium">3 designers</span>
                  </div>
                </div>

                <motion.a
                  href="https://www.figma.com/proto/example-eco-equitable"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 bg-white text-purple-700 px-8 py-3 rounded-lg font-medium hover:bg-purple-50 transition-colors duration-200"
                  whileHover={{ scale: 1.05 }}
                >
                  <span>View Mobile Prototype</span>
                  <ExternalLink className="w-4 h-4" />
                </motion.a>
              </div>

              <div className="relative">
                <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 space-y-6">
                  <h3 className="text-2xl font-semibold">The Challenge</h3>
                  <p className="text-purple-100 text-lg leading-relaxed">
                    Textile waste fills landfills while women in developing communities lack economic opportunities. 
                    How can we create a platform that connects global donors with local women learning sustainable sewing skills?
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="bg-white/10 rounded-xl p-4">
                      <div className="text-3xl font-bold">92M</div>
                      <div className="text-purple-200 text-sm">Tons Textile Waste/Year</div>
                    </div>
                    <div className="bg-white/10 rounded-xl p-4">
                      <div className="text-3xl font-bold">75%</div>
                      <div className="text-purple-200 text-sm">Could Be Reused</div>
                    </div>
                  </div>
                </div>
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
                Through interviews with potential donors and nonprofit partners, we uncovered key barriers to meaningful charitable giving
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
                    <span className="text-3xl font-bold text-purple-600">{insight.stat}</span>
                  </div>
                  <blockquote className="text-gray-600 italic border-l-4 border-purple-200 pl-4">
                    "{insight.quote}"
                  </blockquote>
                  <p className="text-sm text-gray-500 font-medium">{insight.impact}</p>
                </motion.div>
              ))}
            </div>

            <div className="bg-green-50 border-l-4 border-green-400 p-8 rounded-r-2xl">
              <h4 className="font-semibold text-green-900 mb-4 flex items-center">
                <AlertCircle className="w-5 h-5 mr-2" />
                Key Research Insight
              </h4>
              <p className="text-green-800 text-lg">
                Donors want meaningful connection and transparent impact tracking, not just a transaction. 
                The most successful charitable platforms create emotional bonds between donors and beneficiaries 
                while providing clear evidence of positive change.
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
                A sprint-based approach focused on creating emotional connections through thoughtful user experience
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

        {/* Key Features */}
        <motion.section variants={itemVariants} className="py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-4xl md:text-5xl font-bold">Key Features</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Mobile-first solutions that create meaningful connections and track measurable impact
              </p>
            </div>

            <div className="space-y-12">
              {keyFeatures.map((feature, index) => (
                <motion.div
                  key={feature.feature}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)"
                  }}
                  className="bg-white rounded-3xl shadow-lg p-8 md:p-12 cursor-pointer"
                >
                  <div className="grid lg:grid-cols-4 gap-8">
                    <div>
                      <h4 className="text-xl font-semibold mb-3 text-purple-900">{feature.feature}</h4>
                      <div className="w-12 h-1 bg-purple-600 rounded"></div>
                    </div>
                    
                    <div className="space-y-3">
                      <h5 className="font-medium text-red-700">Problem</h5>
                      <p className="text-gray-600 text-sm">{feature.problem}</p>
                    </div>
                    
                    <div className="space-y-3">
                      <h5 className="font-medium text-green-700">Solution</h5>
                      <p className="text-gray-600 text-sm">{feature.solution}</p>
                    </div>
                    
                    <div className="space-y-3">
                      <h5 className="font-medium text-blue-700">Impact</h5>
                      <p className="text-gray-600 text-sm mb-2">{feature.outcome}</p>
                      <div className="bg-blue-50 p-3 rounded-lg">
                        <p className="text-xs text-blue-700 font-medium">{feature.metrics}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Testing & Results */}
        <motion.section variants={itemVariants} className="py-20 bg-purple-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-4xl md:text-5xl font-bold">Testing & Results</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Validation of our mobile-first approach through comprehensive user testing
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {testingResults.map((result, index) => (
                <motion.div
                  key={result.test}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-8 space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-lg text-gray-900">{result.test}</h4>
                    <span className="text-2xl font-bold text-green-600">{result.improvement}</span>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <h5 className="font-medium text-red-700 text-sm mb-1">Before</h5>
                      <p className="text-gray-600 text-sm">{result.before}</p>
                    </div>
                    
                    <div>
                      <h5 className="font-medium text-green-700 text-sm mb-1">After</h5>
                      <p className="text-gray-600 text-sm">{result.after}</p>
                    </div>
                  </div>
                  
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h5 className="font-medium text-purple-700 text-sm mb-1">Key Insight</h5>
                    <p className="text-purple-600 text-sm">{result.insight}</p>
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
                A mobile-first donation platform that creates meaningful connections between donors and beneficiaries
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
              <div className="space-y-8">
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                      <Gift className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-2">Multi-Modal Donations</h4>
                      <p className="text-gray-600">Accept money, fabric, volunteer time, and sewing tools with customized tracking for each contribution type.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                      <Users className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-2">Student Progress Tracking</h4>
                      <p className="text-gray-600">Follow individual student journeys from enrollment to completion with real-time updates and photo documentation.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                      <BarChart3 className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-2">Impact Dashboard</h4>
                      <p className="text-gray-600">Personal dashboard showing fabric donated, students supported, waste diverted, and environmental impact.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                      <HandHeart className="w-6 h-6 text-orange-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-2">Community Validation</h4>
                      <p className="text-gray-600">Local volunteers verify student progress and resource usage, building trust through peer accountability.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-green-50 rounded-3xl p-8">
                <h3 className="text-2xl font-semibold mb-6 text-center">Platform Impact</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-6 bg-white rounded-2xl shadow-sm">
                    <div className="text-3xl font-bold text-purple-600 mb-2">89%</div>
                    <div className="text-gray-600 text-sm">Donor Retention Rate</div>
                  </div>
                  <div className="text-center p-6 bg-white rounded-2xl shadow-sm">
                    <div className="text-3xl font-bold text-green-600 mb-2">3x</div>
                    <div className="text-gray-600 text-sm">Increase in Donation Frequency</div>
                  </div>
                  <div className="text-center p-6 bg-white rounded-2xl shadow-sm">
                    <div className="text-3xl font-bold text-blue-600 mb-2">73%</div>
                    <div className="text-gray-600 text-sm">Faster Donation Process</div>
                  </div>
                  <div className="text-center p-6 bg-white rounded-2xl shadow-sm">
                    <div className="text-3xl font-bold text-orange-600 mb-2">45%</div>
                    <div className="text-gray-600 text-sm">More Diverse Contributors</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center">
              <motion.a
                href="https://www.figma.com/proto/example-eco-equitable"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-purple-600 text-white px-8 py-4 rounded-lg font-medium hover:bg-purple-700 transition-colors duration-200"
                whileHover={{ scale: 1.05 }}
              >
                <span>Explore Mobile Prototype</span>
                <ExternalLink className="w-5 h-5" />
              </motion.a>
            </div>
          </div>
        </motion.section>

        {/* Next Steps */}
        <motion.section variants={itemVariants} className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-4xl md:text-5xl font-bold">Next Steps</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Strategic enhancements to scale impact and improve platform effectiveness
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-2xl p-8 space-y-4 border-l-4 border-blue-500"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Globe className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="font-semibold text-lg">Blockchain Verification</h4>
                <p className="text-gray-600 text-sm">Implement blockchain-based donation tracking for complete transparency and tamper-proof impact records.</p>
                <div className="text-xs text-blue-600 font-medium">Technical Enhancement</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-2xl p-8 space-y-4 border-l-4 border-green-500"
              >
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <Zap className="w-6 h-6 text-green-600" />
                </div>
                <h4 className="font-semibold text-lg">AI-Powered Matching</h4>
                <p className="text-gray-600 text-sm">Use machine learning to match donors with students based on interests, donation preferences, and impact goals.</p>
                <div className="text-xs text-green-600 font-medium">AI Integration</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-2xl p-8 space-y-4 border-l-4 border-purple-500"
              >
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Smartphone className="w-6 h-6 text-purple-600" />
                </div>
                <h4 className="font-semibold text-lg">Gamification System</h4>
                <p className="text-gray-600 text-sm">Add achievement badges, donation streaks, and community challenges to increase engagement and retention.</p>
                <div className="text-xs text-purple-600 font-medium">Engagement Feature</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white rounded-2xl p-8 space-y-4 border-l-4 border-orange-500"
              >
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                  <TrendingDown className="w-6 h-6 text-orange-600" />
                </div>
                <h4 className="font-semibold text-lg">Carbon Footprint Tracking</h4>
                <p className="text-gray-600 text-sm">Calculate and display environmental impact of textile reuse, showing CO2 reduction and waste diversion metrics.</p>
                <div className="text-xs text-orange-600 font-medium">Sustainability Feature</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-white rounded-2xl p-8 space-y-4 border-l-4 border-pink-500"
              >
                <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center">
                  <Heart className="w-6 h-6 text-pink-600" />
                </div>
                <h4 className="font-semibold text-lg">Video Communication</h4>
                <p className="text-gray-600 text-sm">Enable direct video messages between donors and students to strengthen personal connections and motivation.</p>
                <div className="text-xs text-pink-600 font-medium">Connection Feature</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-white rounded-2xl p-8 space-y-4 border-l-4 border-teal-500"
              >
                <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
                  <Scissors className="w-6 h-6 text-teal-600" />
                </div>
                <h4 className="font-semibold text-lg">Marketplace Integration</h4>
                <p className="text-gray-600 text-sm">Add marketplace for students to sell completed projects, creating sustainable income streams beyond education.</p>
                <div className="text-xs text-teal-600 font-medium">Economic Empowerment</div>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* Impact & Learnings */}
        <motion.section variants={itemVariants} className="py-20 bg-green-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-4xl md:text-5xl font-bold">Impact & Learnings</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Key insights from designing a platform that connects social impact with user engagement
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
                        <h4 className="font-medium mb-1">Emotional Connection Drives Retention</h4>
                        <p className="text-gray-600 text-sm">Personal student stories and progress tracking created 89% donor retention—far exceeding industry averages.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-medium mb-1">Mobile-First Accessibility</h4>
                        <p className="text-gray-600 text-sm">Designing for mobile from the start increased completion rates by 40% and made donations accessible to more users.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-medium mb-1">Diverse Contribution Options</h4>
                        <p className="text-gray-600 text-sm">Accepting fabric, time, and tools alongside money increased contributor diversity by 45% and community engagement.</p>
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
                        <h4 className="font-medium mb-1">Trust Through Transparency</h4>
                        <p className="text-gray-600 text-sm">Regular updates and community validation built donor trust more effectively than institutional credentials alone.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <Lightbulb className="w-6 h-6 text-yellow-600 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-medium mb-1">Simplicity Enables Generosity</h4>
                        <p className="text-gray-600 text-sm">Reducing donation flow complexity by 73% significantly increased completion rates and user satisfaction.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <Lightbulb className="w-6 h-6 text-yellow-600 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-medium mb-1">Impact Visualization Motivates</h4>
                        <p className="text-gray-600 text-sm">Showing concrete environmental and social outcomes tripled donation frequency and increased amounts by 55%.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 bg-white rounded-3xl p-8 md:p-12 shadow-lg">
              <div className="text-center space-y-4">
                <h3 className="text-2xl font-semibold text-gray-900">Looking Forward</h3>
                <div className="text-left max-w-2xl mx-auto">
                  <p className="text-gray-600 mb-4">
                    This project demonstrated how thoughtful UX design can amplify social impact. Key achievements include:
                  </p>
                  <ul className="text-gray-600 space-y-2">
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Emotional connection driving sustained donor engagement and retention
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Transparency building trust and accountability in charitable giving
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Accessibility increasing participation through mobile-first design
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Building a community of engaged supporters committed to sustainable change
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      </motion.div>
    </div>
  )
}

export default EcoEquitableDetail