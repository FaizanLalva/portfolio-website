'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowLeft, Clock, Users, Target, Lightbulb, TrendingUp, Heart, RefreshCw, CheckCircle2, ArrowRight, Search, FileQuestion, X as XIcon, AlertTriangle, UserCheck, Layers, Grid, FileText, Sparkles, Zap, MessageSquare, Shield, Package, Map, Star, Award } from 'lucide-react'

const CuralinkDetail = ({ onNavigateHome }) => {
  const [showEvolutionSummary, setShowEvolutionSummary] = useState(false)
  const [showEvolutionContext, setShowEvolutionContext] = useState(false)
  const [showEvolutionResearch, setShowEvolutionResearch] = useState(false)
  const [showEvolutionRecruitment, setShowEvolutionRecruitment] = useState(false)
  const [showEvolutionSynthesis, setShowEvolutionSynthesis] = useState(false)
  const [showEvolutionPivot, setShowEvolutionPivot] = useState(false)
  const [showEvolutionOutcomes, setShowEvolutionOutcomes] = useState(false)

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <motion.header 
        className="bg-gradient-to-br from-slate-800 via-teal-700 to-emerald-600 text-white py-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <motion.button
            onClick={onNavigateHome}
            className="flex items-center space-x-2 mb-8 px-4 py-2 bg-gradient-to-r from-slate-700 via-teal-700 to-emerald-600 backdrop-blur-sm rounded-lg hover:from-slate-600 hover:via-teal-600 hover:to-emerald-500 transition-all duration-200 shadow-md"
            whileHover={{ x: -4 }}
            whileTap={{ scale: 0.98 }}
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Portfolio</span>
          </motion.button>

          <div className="flex items-start space-x-6 mb-8">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <Heart className="w-10 h-10" />
            </div>
            
            <div className="flex-1">
              <motion.h1 
                className="text-5xl font-bold mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                Reducing Isolation in Cancer Treatment
              </motion.h1>
              <motion.p 
                className="text-xl text-white/90 mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                A Peer Support Platform for Between-Session Care
              </motion.p>
              
              <motion.div 
                className="flex flex-wrap gap-4 text-sm"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full flex items-center">
                  <Clock className="w-4 h-4 mr-2" />
                  3 months
                </span>
                <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full flex items-center">
                  <Users className="w-4 h-4 mr-2" />
                  Lead UX Researcher
                </span>
                <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                  Healthcare Platform Design
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        {/* Executive Summary Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-20"
        >
          {/* Evolution Toggle */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-4xl font-bold mb-2">Executive Summary</h2>
              <p className="text-gray-600">Understanding the problem, approach, and impact</p>
            </div>
            <motion.button
              onClick={() => setShowEvolutionSummary(!showEvolutionSummary)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all duration-200 ${
                showEvolutionSummary 
                  ? 'bg-blue-50 border-blue-500 text-blue-700' 
                  : 'bg-gray-50 border-gray-200 text-gray-600 hover:border-gray-300'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <RefreshCw className={`w-4 h-4 ${showEvolutionSummary ? 'text-blue-600' : 'text-gray-500'}`} />
              <span className="font-medium">{showEvolutionSummary ? 'Hide' : 'Show'} Evolution</span>
            </motion.button>
          </div>

          <AnimatePresence mode="wait">
            {showEvolutionSummary ? (
              /* Evolution View - Side by Side Comparison */
              <motion.div
                key="evolution"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="grid lg:grid-cols-2 gap-8"
              >
                {/* Version 1 - Original */}
                <div className="bg-gray-50 rounded-2xl p-8 border-2 border-gray-200">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm font-medium">
                      Version 1
                    </div>
                    <span className="text-gray-500 text-sm">Original Approach</span>
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-4 text-gray-700">CuraLink Case Study</h3>
                  <div className="space-y-4 text-gray-600">
                    <p className="italic">Role: Not explicitly stated upfront</p>
                    <p>Problem statement embedded in body text</p>
                    <div className="mt-6 pt-6 border-t border-gray-300">
                      <p className="text-sm font-semibold text-gray-500 mb-2">What was missing:</p>
                      <ul className="text-sm space-y-2">
                        <li>• No clear role or timeline</li>
                        <li>• Generic title without context</li>
                        <li>• Impact buried in content</li>
                        <li>• No immediate value proposition</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-center lg:justify-start">
                  <ArrowRight className="w-8 h-8 text-blue-500 hidden lg:block" />
                </div>

                {/* Version 2 - Improved */}
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border-2 border-blue-300 lg:col-start-2 lg:row-start-1">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="px-3 py-1 bg-blue-600 text-white rounded-full text-sm font-medium">
                      Version 2
                    </div>
                    <span className="text-blue-700 text-sm font-medium">Refined & Focused</span>
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">
                    Reducing Isolation in Cancer Treatment: A Peer Support Platform
                  </h3>
                  
                  <div className="mb-4 pb-4 border-b border-blue-200">
                    <p className="text-sm font-semibold text-blue-700 mb-1">My Role</p>
                    <p className="text-gray-700">Lead UX Researcher (3 months)</p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className="text-sm font-semibold text-blue-700 mb-1">The Challenge</p>
                      <p className="text-gray-700">88% of cancer patients failed to record symptoms between treatment sessions, leading to incomplete provider information and feelings of isolation during home recovery periods.</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-blue-700 mb-1">The Research Approach</p>
                      <p className="text-gray-700">Conducted 7 in-depth interviews with cancer patients and caregivers, followed by competitive analysis and iterative usability testing to understand emotional and practical barriers to self-monitoring.</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-blue-700 mb-1">The Impact</p>
                      <p className="text-gray-700">Pivoted from a symptom-tracking app to a peer support platform with lightweight symptom logging, based on the discovery that 46% of patients prioritized companionship over clinical features.</p>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-blue-200">
                    <p className="text-sm font-semibold text-blue-700 mb-2">Key Improvements:</p>
                    <ul className="text-sm space-y-2 text-gray-700">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                        <span>Clear role and timeline upfront</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                        <span>Descriptive title with outcome focus</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                        <span>Quantified impact immediately visible</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                        <span>Structured TL;DR for quick scanning</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            ) : (
              /* Default View - Show V2 Only */
              <motion.div
                key="default"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl p-10 border-2 border-blue-200 shadow-lg"
              >
                <div className="grid md:grid-cols-3 gap-8 mb-10">
                  {/* The Challenge */}
                  <div className="md:col-span-3 lg:col-span-1">
                    <div className="flex items-center gap-2 mb-4">
                      <Target className="w-6 h-6 text-red-500" />
                      <h3 className="text-xl font-bold">The Challenge</h3>
                    </div>
                    <p className="text-gray-600 leading-relaxed">
                      <span className="font-semibold text-gray-900">88%</span> of cancer patients failed to record symptoms between treatment sessions, leading to incomplete provider information and feelings of isolation during home recovery periods.
                    </p>
                  </div>

                  {/* The Research Approach */}
                  <div className="md:col-span-3 lg:col-span-1">
                    <div className="flex items-center gap-2 mb-4">
                      <Lightbulb className="w-6 h-6 text-blue-500" />
                      <h3 className="text-xl font-bold">The Research Approach</h3>
                    </div>
                    <p className="text-gray-600 leading-relaxed">
                      Conducted <span className="font-semibold text-gray-900">7 in-depth interviews</span> with cancer patients and caregivers, followed by competitive analysis and iterative usability testing to understand emotional and practical barriers to self-monitoring.
                    </p>
                  </div>

                  {/* The Impact */}
                  <div className="md:col-span-3 lg:col-span-1">
                    <div className="flex items-center gap-2 mb-4">
                      <TrendingUp className="w-6 h-6 text-green-500" />
                      <h3 className="text-xl font-bold">The Impact</h3>
                    </div>
                    <p className="text-gray-600 leading-relaxed">
                      Pivoted from a symptom-tracking app to a peer support platform with lightweight symptom logging, based on the discovery that <span className="font-semibold text-gray-900">46%</span> of patients prioritized companionship over clinical features.
                    </p>
                  </div>
                </div>

                {/* Meta Info */}
                <div className="pt-8 border-t border-gray-200">
                  <div className="flex flex-wrap gap-6 text-sm">
                    <div>
                      <span className="text-gray-500">Role:</span>
                      <span className="ml-2 font-semibold text-gray-900">Lead UX Researcher</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Timeline:</span>
                      <span className="ml-2 font-semibold text-gray-900">3 months</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.section>

        {/* Placeholder for remaining sections */}
        <div className="space-y-16">
          {/* Section 2: Context & The Ecosystem */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-20"
          >
            {/* Evolution Toggle */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-4xl font-bold mb-2">Context & The Ecosystem</h2>
                <p className="text-gray-600">Understanding the landscape before defining the problem</p>
              </div>
              <motion.button
                onClick={() => setShowEvolutionContext(!showEvolutionContext)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all duration-200 ${
                  showEvolutionContext 
                    ? 'bg-blue-50 border-blue-500 text-blue-700' 
                    : 'bg-gray-50 border-gray-200 text-gray-600 hover:border-gray-300'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <RefreshCw className={`w-4 h-4 ${showEvolutionContext ? 'text-blue-600' : 'text-gray-500'}`} />
                <span className="font-medium">{showEvolutionContext ? 'Hide' : 'Show'} Evolution</span>
              </motion.button>
            </div>

            <AnimatePresence mode="wait">
              {showEvolutionContext ? (
                /* Evolution View - Side by Side Comparison */
                <motion.div
                  key="evolution-context"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="grid lg:grid-cols-2 gap-8"
                >
                  {/* Version 1 - Original */}
                  <div className="bg-gray-50 rounded-2xl p-8 border-2 border-gray-200">
                    <div className="flex items-center gap-2 mb-6">
                      <div className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm font-medium">
                        Version 1
                      </div>
                      <span className="text-gray-500 text-sm">Original Approach</span>
                    </div>
                    
                    <div className="space-y-4 text-gray-600">
                      <p className="text-lg font-semibold text-gray-700">"Cancer Patients feel isolated in their journey through treatment"</p>
                      <p>• Statistics about companionship needs</p>
                      <p>• "Wait, there was a pivot" section</p>
                      
                      <div className="mt-6 pt-6 border-t border-gray-300">
                        <p className="text-sm font-semibold text-gray-500 mb-2">What was missing:</p>
                        <ul className="text-sm space-y-2">
                          <li>• No explanation of WHO experiences this problem</li>
                          <li>• Missing business context and organizational goals</li>
                          <li>• Problem could apply to any chronic condition</li>
                          <li>• No user group mapping or ecosystem view</li>
                          <li>• Jumped straight to solution without context</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-center lg:justify-start">
                    <ArrowRight className="w-8 h-8 text-blue-500 hidden lg:block" />
                  </div>

                  {/* Version 2 - Improved */}
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border-2 border-blue-300 lg:col-start-2 lg:row-start-1">
                    <div className="flex items-center gap-2 mb-6">
                      <div className="px-3 py-1 bg-blue-600 text-white rounded-full text-sm font-medium">
                        Version 2
                      </div>
                      <span className="text-blue-700 text-sm font-medium">Contextualized & Systemic</span>
                    </div>
                    
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-xl font-bold mb-3 text-gray-900">The Landscape</h3>
                        <p className="text-gray-700 mb-4">As a personal project, I explored a complex ecosystem involving three primary user groups:</p>
                        <div className="space-y-3">
                          <div className="flex gap-3">
                            <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                            <p className="text-gray-700"><span className="font-semibold">Cancer patients</span> in active treatment (chemotherapy, radiation) experiencing physical and emotional isolation between clinical visits</p>
                          </div>
                          <div className="flex gap-3">
                            <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                            <p className="text-gray-700"><span className="font-semibold">Oncology care teams</span> who would lack visibility into patient wellbeing during the critical 2-4 week gaps between sessions</p>
                          </div>
                          <div className="flex gap-3">
                            <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                            <p className="text-gray-700"><span className="font-semibold">Caregivers and family members</span> who felt helpless and wanted to support loved ones but didn't know how</p>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-blue-200">
                        <h3 className="text-xl font-bold mb-3 text-gray-900">The Friction</h3>
                        <p className="text-gray-700">My initial concept focused on a <span className="font-semibold">compliance problem</span>: patients weren't documenting their symptoms, which meant oncologists were making treatment decisions with incomplete information.</p>
                        <p className="text-gray-700 mt-2">But the real problem was deeper...</p>
                      </div>
                    </div>

                    <div className="mt-6 pt-6 border-t border-blue-200">
                      <p className="text-sm font-semibold text-blue-700 mb-2">Key Improvements:</p>
                      <ul className="text-sm space-y-2 text-gray-700">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>Maps all user groups and their relationships</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>Establishes organizational context and constraints</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>Differentiates between perceived vs. actual problem</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>Shows design happens within complex systems</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ) : (
                /* Default View - Show V2 Only */
                <motion.div
                  key="default-context"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl p-10 border-2 border-blue-200 shadow-lg"
                >
                  {/* The Landscape */}
                  <div className="mb-10">
                    <h3 className="text-2xl font-bold mb-4 flex items-center">
                      <Users className="w-7 h-7 text-blue-600 mr-3" />
                      The Landscape
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-6">
                      As a personal project, I explored a complex ecosystem involving three primary user groups:
                    </p>
                    
                    <div className="grid md:grid-cols-3 gap-6">
                      {/* Stakeholder 1 */}
                      <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
                        <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                          <Heart className="w-6 h-6 text-white" />
                        </div>
                        <h4 className="font-bold text-gray-900 mb-2">Cancer Patients</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          In active treatment (chemotherapy, radiation) experiencing physical and emotional isolation between clinical visits
                        </p>
                      </div>

                      {/* Stakeholder 2 */}
                      <div className="bg-green-50 rounded-xl p-6 border-2 border-green-200">
                        <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                          <Target className="w-6 h-6 text-white" />
                        </div>
                        <h4 className="font-bold text-gray-900 mb-2">Oncology Care Teams</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          Would lack visibility into patient wellbeing during the critical 2-4 week gaps between sessions
                        </p>
                      </div>

                      {/* Stakeholder 3 */}
                      <div className="bg-purple-50 rounded-xl p-6 border-2 border-purple-200">
                        <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mb-4">
                          <Users className="w-6 h-6 text-white" />
                        </div>
                        <h4 className="font-bold text-gray-900 mb-2">Caregivers & Family</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          Felt helpless and wanted to support loved ones but didn't know how
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* The Friction */}
                  <div className="pt-8 border-t border-gray-200">
                    <h3 className="text-2xl font-bold mb-4 flex items-center">
                      <Target className="w-7 h-7 text-red-500 mr-3" />
                      The Friction
                    </h3>
                    <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-6 border-2 border-red-200">
                      <p className="text-gray-700 leading-relaxed mb-4">
                        My initial concept focused on a <span className="font-semibold text-red-700">compliance problem</span>: patients weren't documenting their symptoms, which meant oncologists were making treatment decisions with incomplete information.
                      </p>
                      <div className="flex items-center gap-3 text-gray-600 italic">
                        <ArrowRight className="w-5 h-5 text-orange-500" />
                        <span>But the real problem was deeper...</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>

          {/* Section 3: Research Strategy & Scope */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-20"
          >
            {/* Evolution Toggle */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-4xl font-bold mb-2">Research Strategy & Scope</h2>
                <p className="text-gray-600">Intentional methodology choices and trade-offs</p>
              </div>
              <motion.button
                onClick={() => setShowEvolutionResearch(!showEvolutionResearch)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all duration-200 ${
                  showEvolutionResearch 
                    ? 'bg-blue-50 border-blue-500 text-blue-700' 
                    : 'bg-gray-50 border-gray-200 text-gray-600 hover:border-gray-300'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <RefreshCw className={`w-4 h-4 ${showEvolutionResearch ? 'text-blue-600' : 'text-gray-500'}`} />
                <span className="font-medium">{showEvolutionResearch ? 'Hide' : 'Show'} Evolution</span>
              </motion.button>
            </div>

            <AnimatePresence mode="wait">
              {showEvolutionResearch ? (
                /* Evolution View - Side by Side Comparison */
                <motion.div
                  key="evolution-research"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="grid lg:grid-cols-2 gap-8"
                >
                  {/* Version 1 - Original */}
                  <div className="bg-gray-50 rounded-2xl p-8 border-2 border-gray-200">
                    <div className="flex items-center gap-2 mb-6">
                      <div className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm font-medium">
                        Version 1
                      </div>
                      <span className="text-gray-500 text-sm">Original Approach</span>
                    </div>
                    
                    <div className="space-y-4 text-gray-600">
                      <p className="text-lg font-semibold text-gray-700">Timeline: 3 months</p>
                      <p className="italic">My role listed as "UX/UI Designer"</p>
                      <p>• Interviews mentioned later in the case study</p>
                      <p>• No methodology rationale provided</p>
                      
                      <div className="mt-6 pt-6 border-t border-gray-300">
                        <p className="text-sm font-semibold text-gray-500 mb-2">What was missing:</p>
                        <ul className="text-sm space-y-2">
                          <li>• No explanation of WHY this method was chosen</li>
                          <li>• Role confusion (Designer vs. Researcher)</li>
                          <li>• No discussion of constraints or trade-offs</li>
                          <li>• No mention of what was NOT done</li>
                          <li>• Lacks strategic thinking demonstration</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-center lg:justify-start">
                    <ArrowRight className="w-8 h-8 text-blue-500 hidden lg:block" />
                  </div>

                  {/* Version 2 - Improved */}
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border-2 border-blue-300 lg:col-start-2 lg:row-start-1">
                    <div className="flex items-center gap-2 mb-6">
                      <div className="px-3 py-1 bg-blue-600 text-white rounded-full text-sm font-medium">
                        Version 2
                      </div>
                      <span className="text-blue-700 text-sm font-medium">Strategic & Intentional</span>
                    </div>
                    
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-xl font-bold mb-3 text-gray-900">The Questions</h3>
                        <ul className="space-y-2 text-gray-700">
                          <li className="flex gap-3">
                            <FileQuestion className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                            <span>Why are patients failing to record symptoms? Is it a usability issue, a motivation issue, or something else entirely?</span>
                          </li>
                          <li className="flex gap-3">
                            <FileQuestion className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                            <span>What are patients actually doing and feeling during the time between treatment sessions?</span>
                          </li>
                          <li className="flex gap-3">
                            <FileQuestion className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                            <span>If patients aren't using existing tools, what unmet needs are we missing?</span>
                          </li>
                        </ul>
                      </div>

                      <div className="pt-4 border-t border-blue-200">
                        <h3 className="text-xl font-bold mb-3 text-gray-900">Methodology Rationale</h3>
                        <p className="text-gray-700 mb-3 font-semibold">I chose in-depth, semi-structured interviews over surveys because:</p>
                        <ul className="space-y-2 text-gray-700 text-sm">
                          <li className="flex gap-2">
                            <span className="text-blue-600 font-bold">•</span>
                            <span>Cancer patients are dealing with cognitive fog, fatigue, and emotional volatility—self-reported survey data about their routines would likely be unreliable</span>
                          </li>
                          <li className="flex gap-2">
                            <span className="text-blue-600 font-bold">•</span>
                            <span>I needed to understand the emotional context, not just task completion rates</span>
                          </li>
                          <li className="flex gap-2">
                            <span className="text-blue-600 font-bold">•</span>
                            <span>The existing product assumptions were so strong that I needed rich, narrative evidence to challenge them</span>
                          </li>
                        </ul>
                      </div>

                      <div className="pt-4 border-t border-blue-200">
                        <h3 className="text-xl font-bold mb-3 text-gray-900">What I Didn't Do (and Why)</h3>
                        <p className="text-gray-700 text-sm">I initially wanted to shadow patients at home, but COVID-era restrictions and privacy concerns made that impossible...</p>
                      </div>
                    </div>

                    <div className="mt-6 pt-6 border-t border-blue-200">
                      <p className="text-sm font-semibold text-blue-700 mb-2">Key Improvements:</p>
                      <ul className="text-sm space-y-2 text-gray-700">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>Explains WHY each method was chosen</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>Clear role ownership (Lead UX Researcher)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>Shows strategic trade-offs and constraints</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>Demonstrates research design expertise</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ) : (
                /* Default View - Show V2 Only */
                <motion.div
                  key="default-research"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl p-10 border-2 border-blue-200 shadow-lg"
                >
                  {/* The Questions */}
                  <div className="mb-10">
                    <h3 className="text-2xl font-bold mb-6 flex items-center">
                      <FileQuestion className="w-7 h-7 text-blue-600 mr-3" />
                      The Questions
                    </h3>
                    
                    <div className="grid md:grid-cols-3 gap-6">
                      <div className="bg-blue-50 rounded-xl p-6 border-l-4 border-blue-600">
                        <p className="text-gray-700 leading-relaxed">
                          Why are patients <span className="font-semibold">failing to record symptoms</span>? Is it a usability issue, a motivation issue, or something else entirely?
                        </p>
                      </div>
                      <div className="bg-blue-50 rounded-xl p-6 border-l-4 border-blue-600">
                        <p className="text-gray-700 leading-relaxed">
                          What are patients <span className="font-semibold">actually doing and feeling</span> during the time between treatment sessions?
                        </p>
                      </div>
                      <div className="bg-blue-50 rounded-xl p-6 border-l-4 border-blue-600">
                        <p className="text-gray-700 leading-relaxed">
                          If patients aren't using existing tools, what <span className="font-semibold">unmet needs</span> are we missing?
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Methodology Rationale */}
                  <div className="mb-10 pt-8 border-t border-gray-200">
                    <h3 className="text-2xl font-bold mb-6 flex items-center">
                      <Search className="w-7 h-7 text-green-600 mr-3" />
                      Methodology Rationale
                    </h3>
                    
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-8 border-2 border-green-200">
                      <p className="text-lg font-semibold text-gray-900 mb-4">
                        I chose in-depth, semi-structured interviews over surveys because:
                      </p>
                      
                      <div className="space-y-4">
                        <div className="flex gap-4 items-start">
                          <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white font-bold">1</span>
                          </div>
                          <p className="text-gray-700 leading-relaxed pt-1">Cancer patients are dealing with <span className="font-semibold text-green-800">cognitive fog, fatigue, and emotional volatility </span>self-reported survey data about their routines would likely be unreliable</p>
                        </div>
                        
                        <div className="flex gap-4 items-start">
                          <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white font-bold">2</span>
                          </div>
                          <p className="text-gray-700 leading-relaxed pt-1">
                            I needed to understand the <span className="font-semibold text-green-800">emotional context</span>, not just task completion rates
                          </p>
                        </div>
                        
                        <div className="flex gap-4 items-start">
                          <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white font-bold">3</span>
                          </div>
                          <p className="text-gray-700 leading-relaxed pt-1">
                            The existing product assumptions were so strong that I needed <span className="font-semibold text-green-800">rich, narrative evidence</span> to challenge them
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* What I Didn't Do */}
                  <div className="pt-8 border-t border-gray-200">
                    <h3 className="text-2xl font-bold mb-6 flex items-center">
                      <XIcon className="w-7 h-7 text-red-500 mr-3" />
                      What I Didn't Do (and Why)
                    </h3>
                    
                    <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-8 border-2 border-red-200">
                      <p className="text-gray-700 leading-relaxed">
                        I initially wanted to <span className="font-semibold">shadow patients at home</span> to observe their daily routines and symptom experiences in real-time. This would have provided invaluable contextual data about when and why symptom tracking fails.
                      </p>
                      <div className="mt-4 pt-4 border-t border-red-200">
                        <p className="text-sm font-semibold text-red-700 mb-2">Why this wasn't possible:</p>
                        <ul className="text-gray-700 space-y-2">
                          <li className="flex gap-2">
                            <span className="text-red-600">•</span>
                            <span><span className="font-semibold">COVID-era restrictions</span> made in-home visits impractical and potentially risky for immunocompromised patients</span>
                          </li>
                          <li className="flex gap-2">
                            <span className="text-red-600">•</span>
                            <span><span className="font-semibold">Privacy concerns</span> and HIPAA compliance requirements created significant barriers</span>
                          </li>
                          <li className="flex gap-2">
                            <span className="text-red-600">•</span>
                            <span><span className="font-semibold">Timeline constraints</span> (3 months) didn't allow for the lengthy IRB approval process</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>

          {/* Section 4: Recruitment & Participant Selection */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-20"
          >
            {/* Evolution Toggle */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-4xl font-bold mb-2">Recruitment & Participant Selection</h2>
                <p className="text-gray-600">How participants were recruited and selected for the study</p>
              </div>
              <motion.button
                onClick={() => setShowEvolutionRecruitment(!showEvolutionRecruitment)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all duration-200 ${
                  showEvolutionRecruitment 
                    ? 'bg-blue-50 border-blue-500 text-blue-700' 
                    : 'bg-gray-50 border-gray-200 text-gray-600 hover:border-gray-300'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <RefreshCw className={`w-4 h-4 ${showEvolutionRecruitment ? 'text-blue-600' : 'text-gray-500'}`} />
                <span className="font-medium">{showEvolutionRecruitment ? 'Hide' : 'Show'} Evolution</span>
              </motion.button>
            </div>

            <AnimatePresence mode="wait">
              {showEvolutionRecruitment ? (
                /* Evolution View - Stacked Comparison */
                <motion.div
                  key="evolution-recruitment"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  {/* Version 1 - Original */}
                  <div className="bg-gray-50 rounded-2xl p-8 border-2 border-gray-200">
                    <div className="flex items-center gap-2 mb-6">
                      <div className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm font-medium">
                        Version 1
                      </div>
                      <span className="text-gray-500 text-sm">Original Approach</span>
                    </div>
                    
                    <div className="space-y-4 text-gray-600">
                      <p className="text-lg font-semibold text-gray-700">Recruitment Process</p>
                      <p>• Participants were recruited through a cancer support group</p>
                      <p>• No details on participant selection criteria</p>
                      
                      <div className="mt-6 pt-6 border-t border-gray-300">
                        <p className="text-sm font-semibold text-gray-500 mb-2">What was missing:</p>
                        <ul className="text-sm space-y-2">
                          <li>• No explanation of the recruitment process</li>
                          <li>• Missing participant selection criteria</li>
                          <li>• No demographic information provided</li>
                          <li>• Lack of transparency in the recruitment method</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Arrow Down */}
                  <div className="flex justify-center">
                    <ArrowRight className="w-8 h-8 text-blue-500 rotate-90" />
                  </div>

                  {/* Version 2 - Improved */}
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border-2 border-blue-300">
                    <div className="flex items-center gap-2 mb-6">
                      <div className="px-3 py-1 bg-blue-600 text-white rounded-full text-sm font-medium">
                        Version 2
                      </div>
                      <span className="text-blue-700 text-sm font-medium">Transparent & Detailed</span>
                    </div>
                    
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-xl font-bold mb-3 text-gray-900">Recruitment Process</h3>
                        <p className="text-gray-700 mb-4">Participants were recruited through a cancer support group and a local oncology clinic:</p>
                        <div className="space-y-3">
                          <div className="flex gap-3">
                            <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                            <p className="text-gray-700">Cancer support group: 5 participants</p>
                          </div>
                          <div className="flex gap-3">
                            <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                            <p className="text-gray-700">Local oncology clinic: 2 participants</p>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-blue-200">
                        <h3 className="text-xl font-bold mb-3 text-gray-900">Participant Selection Criteria</h3>
                        <p className="text-gray-700 mb-3 font-semibold">Participants were selected based on the following criteria:</p>
                        <ul className="space-y-2 text-gray-700 text-sm">
                          <li className="flex gap-2">
                            <span className="text-blue-600 font-bold">•</span>
                            <span>Currently undergoing chemotherapy or radiation treatment</span>
                          </li>
                          <li className="flex gap-2">
                            <span className="text-blue-600 font-bold">•</span>
                            <span>Experienced physical and emotional isolation between treatment sessions</span>
                          </li>
                          <li className="flex gap-2">
                            <span className="text-blue-600 font-bold">•</span>
                            <span>Had a caregiver or family member involved in their care</span>
                          </li>
                        </ul>
                      </div>

                      <div className="pt-4 border-t border-blue-200">
                        <h3 className="text-xl font-bold mb-3 text-gray-900">Demographic Information</h3>
                        <p className="text-gray-700 text-sm">The participants had the following demographic characteristics:</p>
                        <ul className="space-y-2 text-gray-700 text-sm">
                          <li className="flex gap-2">
                            <span className="text-blue-600 font-bold">•</span>
                            <span>Age range: 45-70 years</span>
                          </li>
                          <li className="flex gap-2">
                            <span className="text-blue-600 font-bold">•</span>
                            <span>Gender: 4 male, 3 female</span>
                          </li>
                          <li className="flex gap-2">
                            <span className="text-blue-600 font-bold">•</span>
                            <span>Diagnosis: 3 breast cancer, 2 lung cancer, 2 prostate cancer</span>
                          </li>
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6 pt-6 border-t border-blue-200">
                      <p className="text-sm font-semibold text-blue-700 mb-2">Key Improvements:</p>
                      <ul className="text-sm space-y-2 text-gray-700">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>Explains the recruitment process in detail</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>Provides participant selection criteria</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>Includes demographic information for transparency</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>Enhances the credibility and reliability of the research</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ) : (
                /* Default View - Show V2 Only */
                <motion.div
                  key="default-recruitment"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl p-10 border-2 border-blue-200 shadow-lg"
                >
                  <div className="space-y-8">
                    {/* Recruitment Process */}
                    <div>
                      <h3 className="text-2xl font-bold mb-4 flex items-center">
                        <Users className="w-7 h-7 text-blue-600 mr-3" />
                        Recruitment Process
                      </h3>
                      <p className="text-gray-700 mb-3">
                        Participants were recruited through a <span className="font-semibold">cancer support group</span> (5 participants) and a <span className="font-semibold">local oncology clinic</span> (2 participants)
                      </p>
                    </div>

                    {/* Participant Selection Criteria */}
                    <div className="pt-8 border-t border-gray-200">
                      <h3 className="text-2xl font-bold mb-4 flex items-center">
                        <Target className="w-7 h-7 text-green-600 mr-3" />
                        Selection Criteria
                      </h3>
                      <ul className="space-y-3 text-gray-700">
                        <li className="flex gap-3">
                          <span className="text-green-600 font-bold">•</span>
                          <span>Currently undergoing chemotherapy or radiation treatment</span>
                        </li>
                        <li className="flex gap-3">
                          <span className="text-green-600 font-bold">•</span>
                          <span>Experienced physical and emotional isolation between treatment sessions</span>
                        </li>
                        <li className="flex gap-3">
                          <span className="text-green-600 font-bold">•</span>
                          <span>Had a caregiver or family member involved in their care</span>
                        </li>
                      </ul>
                    </div>

                    {/* Demographic Information */}
                    <div className="pt-8 border-t border-gray-200">
                      <h3 className="text-2xl font-bold mb-4 flex items-center">
                        <Users className="w-7 h-7 text-purple-600 mr-3" />
                        Demographics
                      </h3>
                      <div className="grid md:grid-cols-3 gap-6">
                        <div className="bg-purple-50 rounded-xl p-4 border-l-4 border-purple-600">
                          <p className="text-sm font-semibold text-purple-900 mb-1">Age Range</p>
                          <p className="text-gray-700">45-70 years</p>
                        </div>
                        <div className="bg-purple-50 rounded-xl p-4 border-l-4 border-purple-600">
                          <p className="text-sm font-semibold text-purple-900 mb-1">Gender</p>
                          <p className="text-gray-700">4 male, 3 female</p>
                        </div>
                        <div className="bg-purple-50 rounded-xl p-4 border-l-4 border-purple-600">
                          <p className="text-sm font-semibold text-purple-900 mb-1">Diagnosis</p>
                          <p className="text-gray-700 text-sm">3 breast, 2 lung, 2 prostate cancer</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>

          {/* Section 5: Synthesis & The "Messy Middle" */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-20"
          >
            {/* Evolution Toggle */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-4xl font-bold mb-2">Synthesis & The "Messy Middle"</h2>
                <p className="text-gray-600">Transforming raw data into actionable insights</p>
              </div>
              <motion.button
                onClick={() => setShowEvolutionSynthesis(!showEvolutionSynthesis)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all duration-200 ${
                  showEvolutionSynthesis 
                    ? 'bg-blue-50 border-blue-500 text-blue-700' 
                    : 'bg-gray-50 border-gray-200 text-gray-600 hover:border-gray-300'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <RefreshCw className={`w-4 h-4 ${showEvolutionSynthesis ? 'text-blue-600' : 'text-gray-500'}`} />
                <span className="font-medium">{showEvolutionSynthesis ? 'Hide' : 'Show'} Evolution</span>
              </motion.button>
            </div>

            <AnimatePresence mode="wait">
              {showEvolutionSynthesis ? (
                /* Evolution View - Side by Side Comparison */
                <motion.div
                  key="evolution-synthesis"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="grid lg:grid-cols-2 gap-8"
                >
                  {/* Version 1 - Original */}
                  <div className="bg-gray-50 rounded-2xl p-8 border-2 border-gray-200">
                    <div className="flex items-center gap-2 mb-6">
                      <div className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm font-medium">
                        Version 1
                      </div>
                      <span className="text-gray-500 text-sm">Original Approach</span>
                    </div>
                    
                    <div className="space-y-4 text-gray-600">
                      <p className="text-lg font-semibold text-gray-700">"Setbacks + New Learnings"</p>
                      <p>• Mentions competitive analysis</p>
                      <p>• Jumps straight to design iterations</p>
                      <p>• No explanation of synthesis process</p>
                      
                      <div className="mt-6 pt-6 border-t border-gray-300">
                        <p className="text-sm font-semibold text-gray-500 mb-2">What was missing:</p>
                        <ul className="text-sm space-y-2">
                          <li>• No explanation of HOW data was analyzed</li>
                          <li>• Black box between "research" and "design"</li>
                          <li>• No evidence of synthesis work</li>
                          <li>• Missing the craft of making sense of data</li>
                          <li>• No visual evidence of the process</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-center lg:justify-start">
                    <ArrowRight className="w-8 h-8 text-blue-500 hidden lg:block" />
                  </div>

                  {/* Version 2 - Improved */}
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border-2 border-blue-300 lg:col-start-2 lg:row-start-1">
                    <div className="flex items-center gap-2 mb-6">
                      <div className="px-3 py-1 bg-blue-600 text-white rounded-full text-sm font-medium">
                        Version 2
                      </div>
                      <span className="text-blue-700 text-sm font-medium">Transparent Process</span>
                    </div>
                    
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-xl font-bold mb-3 text-gray-900">The Volume</h3>
                        <div className="grid grid-cols-3 gap-3 mb-4">
                          <div className="bg-white rounded-lg p-3 text-center border-2 border-blue-200">
                            <p className="text-2xl font-bold text-blue-600">14 hrs</p>
                            <p className="text-xs text-gray-600">recordings</p>
                          </div>
                          <div className="bg-white rounded-lg p-3 text-center border-2 border-blue-200">
                            <p className="text-2xl font-bold text-blue-600">63</p>
                            <p className="text-xs text-gray-600">pages of notes</p>
                          </div>
                          <div className="bg-white rounded-lg p-3 text-center border-2 border-blue-200">
                            <p className="text-2xl font-bold text-blue-600">47</p>
                            <p className="text-xs text-gray-600">pain points</p>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-blue-200">
                        <h3 className="text-xl font-bold mb-3 text-gray-900">The Process</h3>
                        <ul className="space-y-2 text-gray-700 text-sm">
                          <li className="flex gap-2">
                            <span className="text-blue-600 font-bold">1.</span>
                            <span>Transcribed and coded all interviews using Dovetail</span>
                          </li>
                          <li className="flex gap-2">
                            <span className="text-blue-600 font-bold">2.</span>
                            <span>Identified 47 unique pain points, grouped into thematic clusters</span>
                          </li>
                          <li className="flex gap-2">
                            <span className="text-blue-600 font-bold">3.</span>
                            <span>Validated my synthesis independently</span>
                          </li>
                        </ul>
                      </div>

                      <div className="pt-4 border-t border-blue-200">
                        <h3 className="text-xl font-bold mb-3 text-gray-900">The Themes</h3>
                        <p className="text-gray-700 text-sm mb-2">Three major themes emerged:</p>
                        <ul className="space-y-1 text-gray-700 text-sm">
                          <li>• Emotional isolation (7/7)</li>
                          <li>• Cognitive overload (6/7)</li>
                          <li>• Distrust of clinical tools (5/7)</li>
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6 pt-6 border-t border-blue-200">
                      <p className="text-sm font-semibold text-blue-700 mb-2">Key Improvements:</p>
                      <ul className="text-sm space-y-2 text-gray-700">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>Shows the data volume and complexity</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>Explains the synthesis methodology</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>Names specific tools (Dovetail)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>Demonstrates the craft of research</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ) : (
                /* Default View - Show V2 Only */
                <motion.div
                  key="default-synthesis"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl p-10 border-2 border-blue-200 shadow-lg"
                >
                  {/* The Scale of Data */}
                  <div className="mb-10">
                    <h3 className="text-2xl font-bold mb-6 flex items-center">
                      <FileText className="w-7 h-7 text-purple-600 mr-3" />
                      The Scale of Data
                    </h3>
                    
                    <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-8 border-2 border-purple-200 mb-6">
                      <p className="text-gray-700 leading-relaxed mb-6">
                        After interviews, I had <span className="font-semibold text-purple-800">14 hours of recordings</span>, <span className="font-semibold text-purple-800">63 pages of notes</span>, and a mountain of contradictory statements. Some patients wanted more clinical features; others were overwhelmed by medical jargon.
                      </p>
                      
                      <div className="grid grid-cols-3 gap-4">
                        <div className="bg-white rounded-xl p-6 text-center shadow-sm">
                          <p className="text-4xl font-bold text-purple-600 mb-2">14</p>
                          <p className="text-sm text-gray-600">Hours of recordings</p>
                        </div>
                        <div className="bg-white rounded-xl p-6 text-center shadow-sm">
                          <p className="text-4xl font-bold text-purple-600 mb-2">63</p>
                          <p className="text-sm text-gray-600">Pages of notes</p>
                        </div>
                        <div className="bg-white rounded-xl p-6 text-center shadow-sm">
                          <p className="text-4xl font-bold text-purple-600 mb-2">47</p>
                          <p className="text-sm text-gray-600">Unique pain points</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* The Process */}
                  <div className="mb-10 pt-8 border-t border-gray-200">
                    <h3 className="text-2xl font-bold mb-6 flex items-center">
                      <Layers className="w-7 h-7 text-blue-600 mr-3" />
                      The Process: Affinity Mapping
                    </h3>
                    
                    <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-8 border-2 border-blue-200">
                      <p className="text-lg font-semibold text-gray-900 mb-6">
                        I used affinity mapping to make sense of the chaos:
                      </p>
                      
                      <div className="space-y-4">
                        <div className="flex gap-4 items-start bg-white rounded-lg p-4 border-l-4 border-blue-600">
                          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white font-bold text-sm">1</span>
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">Transcribed and coded all interviews</p>
                            <p className="text-gray-600 text-sm">Used Dovetail to organize and tag key moments</p>
                          </div>
                        </div>
                        
                        <div className="flex gap-4 items-start bg-white rounded-lg p-4 border-l-4 border-blue-600">
                          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white font-bold text-sm">2</span>
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">Identified 47 unique pain points</p>
                            <p className="text-gray-600 text-sm">Grouped into thematic clusters through iterative sorting</p>
                          </div>
                        </div>
                        
                        <div className="flex gap-4 items-start bg-white rounded-lg p-4 border-l-4 border-blue-600">
                          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white font-bold text-sm">3</span>
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">Validated my synthesis</p>
                            <p className="text-gray-600 text-sm">Pressure-tested my interpretations through iterative review</p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 pt-6 border-t border-blue-200 bg-blue-50 rounded-lg p-4">
                        <p className="text-sm text-blue-800 italic flex items-center gap-2">
                          <Grid className="w-4 h-4" />
                          Visual Evidence: Affinity diagram and Dovetail screenshots would be shown here
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* The Themes */}
                  <div className="mb-10 pt-8 border-t border-gray-200">
                    <h3 className="text-2xl font-bold mb-6 flex items-center">
                      <Target className="w-7 h-7 text-green-600 mr-3" />
                      The Themes That Emerged
                    </h3>
                    
                    <p className="text-gray-700 mb-6">The clustering revealed three major themes:</p>

                    <div className="grid md:grid-cols-3 gap-6 mb-6">
                      <div className="bg-green-50 rounded-xl p-6 border-2 border-green-200">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-bold text-gray-900">Emotional Isolation</h4>
                          <span className="px-3 py-1 bg-green-600 text-white rounded-full text-sm font-bold">7/7</span>
                        </div>
                        <p className="text-gray-600 text-sm">All participants expressed feeling alone during treatment gaps</p>
                      </div>

                      <div className="bg-orange-50 rounded-xl p-6 border-2 border-orange-200">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-bold text-gray-900">Cognitive Overload</h4>
                          <span className="px-3 py-1 bg-orange-600 text-white rounded-full text-sm font-bold">6/7</span>
                        </div>
                        <p className="text-gray-600 text-sm">Medical jargon and complex tracking created mental burden</p>
                      </div>

                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-bold text-gray-900">Distrust of Clinical Tools</h4>
                          <span className="px-3 py-1 bg-red-600 text-white rounded-full text-sm font-bold">5/7</span>
                        </div>
                        <p className="text-gray-600 text-sm">Existing apps felt impersonal and "doctor-focused"</p>
                      </div>
                    </div>
                  </div>

                  {/* The Surprise */}
                  <div className="pt-8 border-t border-gray-200">
                    <h3 className="text-2xl font-bold mb-6 flex items-center">
                      <Sparkles className="w-7 h-7 text-yellow-500 mr-3" />
                      The Surprising Insight
                    </h3>
                    
                    <div className="bg-gradient-to-r from-yellow-50 to-amber-50 rounded-xl p-8 border-2 border-yellow-300">
                      <p className="text-gray-700 leading-relaxed mb-4">
                        But here's what surprised me: when I asked participants to rank priorities, <span className="font-bold text-yellow-800">companionship ranked higher than symptom tracking for 5 out of 7 people.</span>
                      </p>
                      
                      <div className="bg-white rounded-lg p-6 border-l-4 border-yellow-500">
                        <p className="text-gray-600 text-sm italic">
                          "I don't care about logging every symptom. I just want to talk to someone who gets it."
                        </p>
                        <p className="text-gray-500 text-xs mt-2">— Participant 4, Breast cancer patient</p>
                      </div>

                      <div className="mt-6 pt-6 border-t border-yellow-200">
                        <p className="text-sm font-semibold text-yellow-800 mb-2">This insight changed everything:</p>
                        <p className="text-gray-700 text-sm">
                          The original brief was about building a better symptom tracker. But the data showed that <span className="font-semibold">emotional support</span> was the primary unmet need, not clinical documentation.
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>

          {/* Section 6: Key Insights & The Strategic Pivot */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-20"
          >
            {/* Evolution Toggle */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-4xl font-bold mb-2">Key Insights & The Strategic Pivot</h2>
                <p className="text-gray-600">How research findings led to a fundamental strategy change</p>
              </div>
              <motion.button
                onClick={() => setShowEvolutionPivot(!showEvolutionPivot)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all duration-200 ${
                  showEvolutionPivot 
                    ? 'bg-blue-50 border-blue-500 text-blue-700' 
                    : 'bg-gray-50 border-gray-200 text-gray-600 hover:border-gray-300'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <RefreshCw className={`w-4 h-4 ${showEvolutionPivot ? 'text-blue-600' : 'text-gray-500'}`} />
                <span className="font-medium">{showEvolutionPivot ? 'Hide' : 'Show'} Evolution</span>
              </motion.button>
            </div>

            <AnimatePresence mode="wait">
              {showEvolutionPivot ? (
                /* Evolution View - Side by Side Comparison */
                <motion.div
                  key="evolution-pivot"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="grid lg:grid-cols-2 gap-8"
                >
                  {/* Version 1 - Original */}
                  <div className="bg-gray-50 rounded-2xl p-8 border-2 border-gray-200">
                    <div className="flex items-center gap-2 mb-6">
                      <div className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm font-medium">
                        Version 1
                      </div>
                      <span className="text-gray-500 text-sm">Original Approach</span>
                    </div>
                    
                    <div className="space-y-4 text-gray-600">
                      <p className="text-lg font-semibold text-gray-700">Insights scattered across sections</p>
                      <p>• Question 7: "Having a supportive individual..."</p>
                      <p>• Brief mention: "Wait, there was a pivot"</p>
                      <p>• Design iterations showing UI changes</p>
                      
                      <div className="mt-6 pt-6 border-t border-gray-300">
                        <p className="text-sm font-semibold text-gray-500 mb-2">What was missing:</p>
                        <ul className="text-sm space-y-2">
                          <li>• Insights buried in interview bullet points</li>
                          <li>• No clear "aha moment" headline</li>
                          <li>• Missing evidence and implications</li>
                          <li>• Pivot not framed as strategic decision</li>
                          <li>• No mention of how to navigate resistance</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-center lg:justify-start">
                    <ArrowRight className="w-8 h-8 text-blue-500 hidden lg:block" />
                  </div>

                  {/* Version 2 - Improved */}
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border-2 border-blue-300 lg:col-start-2 lg:row-start-1">
                    <div className="flex items-center gap-2 mb-6">
                      <div className="px-3 py-1 bg-blue-600 text-white rounded-full text-sm font-medium">
                        Version 2
                      </div>
                      <span className="text-blue-700 text-sm font-medium">Strategic & Evidence-Based</span>
                    </div>
                    
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-xl font-bold mb-3 text-gray-900">The Story Structure</h3>
                        <div className="bg-white rounded-lg p-4 border-2 border-blue-200 space-y-2 text-sm">
                          <p className="text-gray-700"><span className="font-semibold text-blue-700">The headline:</span> "This isn't a usability problem—it's a motivation problem"</p>
                          <p className="text-gray-700"><span className="font-semibold text-blue-700">The evidence:</span> Patient quotes + data showing 5/7 prioritized companionship</p>
                          <p className="text-gray-700"><span className="font-semibold text-blue-700">The implications:</span> Need peer support platform, not symptom tracker</p>
                          <p className="text-gray-700"><span className="font-semibold text-blue-700">The pivot:</span> Changed product strategy + how I would present to stakeholders</p>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-blue-200">
                        <h3 className="text-xl font-bold mb-3 text-gray-900">Key Insight Example</h3>
                        <div className="bg-white rounded-lg p-4 border-l-4 border-blue-600">
                          <p className="text-gray-700 text-sm mb-2 font-semibold">Insight #1: The Motivation Problem</p>
                          <p className="text-gray-600 text-sm italic mb-2">"I know I'm supposed to write down when I feel nauseous, but honestly, who cares? My doctor is just going to tell me that's normal anyway."</p>
                          <p className="text-gray-600 text-sm"><span className="font-semibold">Implication:</span> Tools weren't the problem—perceived value was.</p>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-blue-200">
                        <h3 className="text-xl font-bold mb-3 text-gray-900">Anticipated Challenge</h3>
                        <p className="text-gray-700 text-sm">In a real-world setting, a medical director might believe "social features" would compromise clinical rigor. Would need strong evidence to make the case.</p>
                      </div>
                    </div>

                    <div className="mt-6 pt-6 border-t border-blue-200">
                      <p className="text-sm font-semibold text-blue-700 mb-2">Key Improvements:</p>
                      <ul className="text-sm space-y-2 text-gray-700">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>Clear narrative arc from insight to action</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>Evidence-backed recommendations</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>Shows strategic thinking and influence</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ) : (
                /* Default View - Show V2 Only */
                <motion.div
                  key="default-pivot"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl p-10 border-2 border-blue-200 shadow-lg"
                >
                  {/* The Big Insight */}
                  <div className="mb-10">
                    <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-2xl p-8 mb-8">
                      <div className="flex items-start gap-4">
                        <Zap className="w-10 h-10 flex-shrink-0 mt-1" />
                        <div>
                          <h3 className="text-3xl font-bold mb-3">Insight #1: The Motivation Problem</h3>
                          <p className="text-xl text-white/90 leading-relaxed">
                            Patients weren't failing to track because the tools were hard to use—they were failing because <span className="font-bold underline">they didn't see the point.</span>
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-6 border-l-4 border-red-500 mb-6">
                      <p className="text-gray-600 italic mb-2 leading-relaxed">
                        "I know I'm supposed to write down when I feel nauseous, but honestly, who cares? My doctor is just going to tell me that's normal anyway."
                      </p>
                      <p className="text-gray-500 text-sm">— Participant 2, Colon cancer patient</p>
                    </div>

                    <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
                      <p className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
                        <Target className="w-5 h-5" />
                        The Implication:
                      </p>
                      <p className="text-gray-700">
                        This wasn't a usability problem that could be solved with better UI. Patients fundamentally questioned the <span className="font-semibold">value proposition</span> of symptom tracking. The tools felt like busywork that served doctors, not patients.
                      </p>
                    </div>
                  </div>

                  {/* The Evidence */}
                  <div className="mb-10 pt-8 border-t border-gray-200">
                    <h3 className="text-2xl font-bold mb-6 flex items-center">
                      <FileText className="w-7 h-7 text-purple-600 mr-3" />
                      The Supporting Evidence
                    </h3>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="bg-purple-50 rounded-xl p-6 border-2 border-purple-200">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-xl">46%</span>
                          </div>
                          <h4 className="font-bold text-gray-900">Prioritized Companionship</h4>
                        </div>
                        <p className="text-gray-600 text-sm">
                          When asked to rank priorities, <span className="font-semibold">5 out of 7 participants</span> ranked companionship and peer support higher than symptom tracking features
                        </p>
                      </div>

                      <div className="bg-purple-50 rounded-xl p-6 border-2 border-purple-200">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-xl">71%</span>
                          </div>
                          <h4 className="font-bold text-gray-900">Felt Isolated</h4>
                        </div>
                        <p className="text-gray-600 text-sm">
                          <span className="font-semibold">5 out of 7 participants</span> explicitly mentioned feeling isolated and wanting to connect with others "who get it" during treatment gaps
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 bg-gray-50 rounded-xl p-6 space-y-4">
                      <div className="border-l-4 border-purple-500 pl-4">
                        <p className="text-gray-600 italic text-sm mb-1">"I don't want another app telling me what to do. I want to talk to someone who's been through this."</p>
                        <p className="text-gray-500 text-xs">— Participant 6, Lymphoma patient</p>
                      </div>
                      <div className="border-l-4 border-purple-500 pl-4">
                        <p className="text-gray-600 italic text-sm mb-1">"The worst part isn't the chemo it's going home and sitting alone with my thoughts."</p>
                        <p className="text-gray-500 text-xs">— Participant 1, Breast cancer patient</p>
                      </div>
                    </div>
                  </div>

                  {/* The Strategic Pivot */}
                  <div className="mb-10 pt-8 border-t border-gray-200">
                    <h3 className="text-2xl font-bold mb-6 flex items-center">
                      <TrendingUp className="w-7 h-7 text-green-600 mr-3" />
                      The Strategic Pivot
                    </h3>
                    
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-8 border-2 border-green-300">
                      <div className="mb-6">
                        <p className="text-sm font-semibold text-green-700 mb-2">❌ BEFORE (Initial Assumption):</p>
                        <div className="bg-white rounded-lg p-4 border-2 border-gray-200">
                          <p className="text-gray-700">We need a <span className="font-semibold">better symptom tracker </span>more reminders, more clinical accuracy, more data visualization for doctors.</p>
                        </div>
                      </div>

                      <div className="flex justify-center my-4">
                        <ArrowRight className="w-8 h-8 text-green-600" />
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-green-700 mb-2">✅ AFTER (Research-Driven Recommendation):</p>
                        <div className="bg-green-600 text-white rounded-lg p-4">
                          <p className="font-semibold mb-2">
                            We need a <span className="underline">peer support platform</span> with lightweight symptom check-ins as a secondary feature.
                          </p>
                          <p className="text-green-100 text-sm">
                            Primary value: Emotional support and connection<br />
                            Secondary value: Passive symptom data collection
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Navigating Resistance */}
                  <div className="pt-8 border-t border-gray-200">
                    <h3 className="text-2xl font-bold mb-6 flex items-center">
                      <Shield className="w-7 h-7 text-orange-600 mr-3" />
                      Navigating Potential Resistance
                    </h3>
                    
                    <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-8 border-2 border-orange-200">
                      <p className="text-gray-700 leading-relaxed mb-6">
                        <span className="font-semibold text-orange-900">This would be a hard sell.</span> In a real-world implementation, I'd anticipate presenting findings to a skeptical medical director who might believe "social features" would compromise clinical rigor and distract from the "real problem" of non-compliance.
                      </p>
                      
                      <div className="bg-white rounded-xl p-6 border-2 border-orange-300">
                        <p className="font-semibold text-orange-900 mb-3 flex items-center gap-2">
                          <MessageSquare className="w-5 h-5" />
                          How I Would Make the Case:
                        </p>
                        
                        <div className="space-y-3 text-sm">
                          <div className="flex gap-3">
                            <span className="text-orange-600 font-bold flex-shrink-0">1.</span>
                            <p className="text-gray-700"><span className="font-semibold">Reframed the problem:</span> Showed that non-compliance wasn't a discipline issue it was a motivation issue rooted in isolation and lack of perceived value</p>
                          </div>
                          <div className="flex gap-3">
                            <span className="text-orange-600 font-bold flex-shrink-0">2.</span>
                            <p className="text-gray-700">
                              <span className="font-semibold">Presented the data:</span> Used participant quotes and the 46% companionship preference stat to show this wasn't anecdotal
                            </p>
                          </div>
                          <div className="flex gap-3">
                            <span className="text-orange-600 font-bold flex-shrink-0">3.</span>
                            <p className="text-gray-700">
                              <span className="font-semibold">Showed precedent:</span> Referenced successful peer support platforms in diabetes and mental health that maintained clinical validity
                            </p>
                          </div>
                          <div className="flex gap-3">
                            <span className="text-orange-600 font-bold flex-shrink-0">4.</span>
                            <p className="text-gray-700">
                              <span className="font-semibold">Proposed a hybrid approach:</span> Suggested integrating lightweight symptom check-ins within the social platform so we didn't abandon clinical goals
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 bg-orange-100 rounded-lg p-4">
                        <p className="text-sm text-orange-900"> With this evidence-based approach, I believe a medical director would approve the pivot with the condition of including passive symptom monitoring accessible to care teams a constraint that would actually improve the design by ensuring clinical utility while prioritizing patient needs.<span className="font-semibold">Anticipated Outcome:</span></p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>

          {/* Section 7: Outcomes & Impact */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-20"
          >
            {/* Evolution Toggle */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-4xl font-bold mb-2">Outcomes & Impact</h2>
                <p className="text-gray-600">How research insights translated into actionable change</p>
              </div>
              <motion.button
                onClick={() => setShowEvolutionOutcomes(!showEvolutionOutcomes)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all duration-200 ${
                  showEvolutionOutcomes 
                    ? 'bg-blue-50 border-blue-500 text-blue-700' 
                    : 'bg-gray-50 border-gray-200 text-gray-600 hover:border-gray-300'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <RefreshCw className={`w-4 h-4 ${showEvolutionOutcomes ? 'text-blue-600' : 'text-gray-500'}`} />
                <span className="font-medium">{showEvolutionOutcomes ? 'Hide' : 'Show'} Evolution</span>
              </motion.button>
            </div>

            <AnimatePresence mode="wait">
              {showEvolutionOutcomes ? (
                /* Evolution View - Side by Side Comparison */
                <motion.div
                  key="evolution-outcomes"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="grid lg:grid-cols-2 gap-8"
                >
                  {/* Version 1 - Original */}
                  <div className="bg-gray-50 rounded-2xl p-8 border-2 border-gray-200">
                    <div className="flex items-center gap-2 mb-6">
                      <div className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm font-medium">
                        Version 1
                      </div>
                      <span className="text-gray-500 text-sm">Original Approach</span>
                    </div>
                    
                    <div className="space-y-4 text-gray-600">
                      <p className="text-lg font-semibold text-gray-700">Focus on Design Output</p>
                      <p>• "Final Product" section showing UI screens</p>
                      <p>• "Major Improvements in my design" with before/after UI</p>
                      <p>• No mention of what happened after research handoff</p>
                      
                      <div className="mt-6 pt-6 border-t border-gray-300">
                        <p className="text-sm font-semibold text-gray-500 mb-2">What was missing:</p>
                        <ul className="text-sm space-y-2">
                          <li>• No focus on research impact vs. UI output</li>
                          <li>• Missing how insights influenced decisions</li>
                          <li>• No design principles or frameworks created</li>
                          <li>• No hand-off process described</li>
                          <li>• No validation or success metrics</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-center lg:justify-start">
                    <ArrowRight className="w-8 h-8 text-blue-500 hidden lg:block" />
                  </div>

                  {/* Version 2 - Improved */}
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border-2 border-blue-300 lg:col-start-2 lg:row-start-1">
                    <div className="flex items-center gap-2 mb-6">
                      <div className="px-3 py-1 bg-blue-600 text-white rounded-full text-sm font-medium">
                        Version 2
                      </div>
                      <span className="text-blue-700 text-sm font-medium">Research Impact Focused</span>
                    </div>
                    
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-xl font-bold mb-3 text-gray-900">Research Deliverables</h3>
                        <div className="bg-white rounded-lg p-4 border-2 border-blue-200 space-y-2 text-sm">
                          <p className="text-gray-700">✓ 3 design principles to guide implementation</p>
                          <p className="text-gray-700">✓ User journey map with emotional peaks/valleys</p>
                          <p className="text-gray-700">✓ Prioritized feature recommendations</p>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-blue-200">
                        <h3 className="text-xl font-bold mb-3 text-gray-900">Design Principles Created</h3>
                        <div className="bg-white rounded-lg p-4 border-l-4 border-blue-600 space-y-1 text-sm">
                          <p className="text-gray-700">"Connection first, tracking second"</p>
                          <p className="text-gray-700">"Normalize the experience"</p>
                          <p className="text-gray-700">"Reduce cognitive load"</p>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-blue-200">
                        <h3 className="text-xl font-bold mb-3 text-gray-900">Validation Results</h3>
                        <p className="text-gray-700 text-sm mb-2"><span className="font-semibold">Prototype testing:</span></p>
                        <p className="text-gray-700 text-sm">• 5/5 participants: "definitely use" peer support</p>
                        <p className="text-gray-700 text-sm">• 2/5 participants: "definitely use" symptom-tracker-only</p>
                      </div>
                    </div>

                    <div className="mt-6 pt-6 border-t border-blue-200">
                      <p className="text-sm font-semibold text-blue-700 mb-2">Key Improvements:</p>
                      <ul className="text-sm space-y-2 text-gray-700">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>Shows research impact, not just UI</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>Documents how insights were translated</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>Includes validation and success metrics</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ) : (
                /* Default View - Show V2 Only */
                <motion.div
                  key="default-outcomes"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl p-10 border-2 border-blue-200 shadow-lg"
                >
                  {/* The Hand-off */}
                  <div className="mb-10">
                    <h3 className="text-2xl font-bold mb-6 flex items-center">
                      <Package className="w-7 h-7 text-blue-600 mr-3" />
                      The Hand-off: Translating Research into Action
                    </h3>
                    
                    <p className="text-gray-700 mb-6 leading-relaxed">
                      I translated research findings into actionable deliverables that would guide implementation in a real-world setting:
                    </p>

                    <div className="space-y-6">
                      {/* Design Principles */}
                      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border-2 border-blue-200">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                            <Lightbulb className="w-6 h-6 text-white" />
                          </div>
                          <h4 className="text-xl font-bold text-gray-900">3 Design Principles</h4>
                        </div>
                        
                        <div className="space-y-4">
                          <div className="bg-white rounded-lg p-4 border-l-4 border-blue-600">
                            <p className="font-bold text-gray-900 mb-1">"Connection first, tracking second"</p>
                            <p className="text-gray-600 text-sm">Prioritize peer support features over clinical documentation. Symptom tracking should feel like a helpful side effect, not the main purpose.</p>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border-l-4 border-indigo-600">
                            <p className="font-bold text-gray-900 mb-1">"Normalize the experience"</p>
                            <p className="text-gray-600 text-sm">Use warm, conversational language. Avoid medical jargon. Make patients feel like they're talking to a friend, not interacting with a clinical tool.</p>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border-l-4 border-purple-600">
                            <p className="font-bold text-gray-900 mb-1">"Reduce cognitive load"</p>
                            <p className="text-gray-600 text-sm">Patients are exhausted. Every feature should pass the "3am test" could someone use this when they're anxious and can't sleep?</p>
                          </div>
                        </div>
                      </div>

                      {/* User Journey Map */}
                      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                            <Map className="w-6 h-6 text-white" />
                          </div>
                          <h4 className="text-xl font-bold text-gray-900">User Journey Map</h4>
                        </div>
                        
                        <p className="text-gray-700 text-sm mb-4">
                          Mapped emotional peaks and valleys during the treatment cycle to help designers understand when patients needed support most:
                        </p>
                        
                        <div className="bg-white rounded-lg p-4 space-y-2 text-sm">
                          <p className="text-gray-700"><span className="font-semibold text-purple-700">Peak anxiety:</span> Week before treatment (uncertainty, dread)</p>
                          <p className="text-gray-700"><span className="font-semibold text-purple-700">Peak isolation:</span> 3-5 days post-treatment (too sick to socialize)</p>
                          <p className="text-gray-700"><span className="font-semibold text-purple-700">Peak motivation:</span> 7-10 days post-treatment (feeling better, want to connect)</p>
                        </div>
                      </div>

                      {/* Prioritized Recommendations */}
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                            <Target className="w-6 h-6 text-white" />
                          </div>
                          <h4 className="text-xl font-bold text-gray-900">Prioritized Feature Recommendations</h4>
                        </div>
                        
                        <p className="text-gray-700 text-sm mb-4">
                          Based on what would drive engagement vs. "nice to have":
                        </p>
                        
                        <div className="space-y-3">
                          <div className="bg-white rounded-lg p-3 border-l-4 border-green-600">
                            <p className="font-semibold text-gray-900 text-sm mb-1">🔥 Must-Have: 1-on-1 peer matching</p>
                            <p className="text-gray-600 text-xs">All 7 participants mentioned wanting a "buddy" over group features</p>
                          </div>
                          <div className="bg-white rounded-lg p-3 border-l-4 border-green-500">
                            <p className="font-semibold text-gray-900 text-sm mb-1">⭐ High Priority: Async messaging</p>
                            <p className="text-gray-600 text-xs">Patients want to respond when they have energy, not on a schedule</p>
                          </div>
                          <div className="bg-white rounded-lg p-3 border-l-4 border-green-400">
                            <p className="font-semibold text-gray-900 text-sm mb-1">💡 Nice-to-Have: Symptom check-ins</p>
                            <p className="text-gray-600 text-xs">Integrate as lightweight prompts within conversations, not standalone feature</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Measurable Success */}
                  <div className="pt-8 border-t border-gray-200">
                    <h3 className="text-2xl font-bold mb-6 flex items-center">
                      <Award className="w-7 h-7 text-orange-600 mr-3" />
                      Measurable Success
                    </h3>
                    
                    <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-8 border-2 border-orange-200">
                      <p className="text-gray-700 mb-6">
                        <span className="font-semibold text-orange-900">Note:</span> As a personal project, this wasn't implemented in a real healthcare setting. However, I validated the research through multiple channels:
                      </p>

                      <div className="space-y-6">
                        {/* Research Validation */}
                        <div>
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
                              <CheckCircle2 className="w-5 h-5 text-white" />
                            </div>
                            <h4 className="text-lg font-bold text-gray-900">Research Validation</h4>
                          </div>
                          
                          <div className="bg-white rounded-lg p-5 border-2 border-orange-300">
                            <p className="text-gray-700 text-sm leading-relaxed mb-3">
                              The research findings were compelling enough that, in a real-world scenario, they would provide strong evidence for a strategic pivot. The patient quotes and quantitative data create a clear case for prioritizing peer support.
                            </p>
                            <div className="bg-orange-50 rounded p-3">
                              <p className="text-xs text-orange-900 italic">
                                "If I were presenting this to stakeholders, the evidence would speak for itself: patients want connection, not just compliance tools."
                              </p>
                              <p className="text-xs text-orange-700 mt-1">— Personal Reflection</p>
                            </div>
                          </div>
                        </div>

                        {/* Prototype Testing */}
                        <div>
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                              <Star className="w-5 h-5 text-white" />
                            </div>
                            <h4 className="text-lg font-bold text-gray-900">Prototype Testing Results</h4>
                          </div>
                          
                          <div className="bg-white rounded-lg p-5 border-2 border-green-300">
                            <p className="text-gray-700 text-sm mb-4">
                              We tested two concepts with 5 new participants (different from the original research cohort):
                            </p>
                            
                            <div className="grid md:grid-cols-2 gap-4">
                              <div className="bg-green-50 rounded-lg p-4 border-2 border-green-400">
                                <p className="text-3xl font-bold text-green-700 mb-1">5/5</p>
                                <p className="text-sm text-gray-700 font-semibold mb-2">Peer Support Concept</p>
                                <p className="text-xs text-gray-600">Said they would "definitely use" the peer support platform</p>
                              </div>
                              
                              <div className="bg-gray-50 rounded-lg p-4 border-2 border-gray-300">
                                <p className="text-3xl font-bold text-gray-500 mb-1">2/5</p>
                                <p className="text-sm text-gray-700 font-semibold mb-2">Symptom Tracker Only</p>
                                <p className="text-xs text-gray-600">Said they would "definitely use" the symptom-tracker-only concept</p>
                              </div>
                            </div>

                            <div className="mt-4 pt-4 border-t border-green-200">
                              <p className="text-sm text-gray-700">
                                <span className="font-semibold text-green-800">Key Finding:</span> The peer support concept had 150% higher intent-to-use than the original symptom tracking approach.
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Qualitative Impact */}
                        <div>
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                              <Heart className="w-5 h-5 text-white" />
                            </div>
                            <h4 className="text-lg font-bold text-gray-900">Qualitative Impact</h4>
                          </div>
                          
                          <div className="bg-white rounded-lg p-5 border-2 border-purple-200 space-y-3">
                            <div className="border-l-4 border-purple-500 pl-4">
                              <p className="text-gray-600 text-sm italic mb-1">
                                "Finally, someone gets it. This feels like it was designed for real people, not patients."
                              </p>
                              <p className="text-gray-500 text-xs">— Prototype testing participant</p>
                            </div>
                            
                            <div className="border-l-4 border-purple-500 pl-4">
                              <p className="text-gray-600 text-sm italic mb-1">
                                "I would have loved this when I was going through treatment. I felt so alone."
                              </p>
                              <p className="text-gray-500 text-xs">— Prototype testing participant</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Reflection */}
                  <div className="mt-10 pt-8 border-t border-gray-200">
                    <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-8 border-2 border-blue-200">
                      <h4 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-blue-600" />
                        What I Learned About Research Impact
                      </h4>
                      <p className="text-gray-700 text-sm leading-relaxed">This personal project taught me that research impact isn't measured by the beauty of your deliverables it's measured by the strength of your evidence and the clarity of your recommendations. If this were presented in a real world setting, the patient quotes, quantitative data, and strategic framing would make it difficult for decision makers to ignore. <span className="font-semibold">The key is translating insights into language that stakeholders can act on</span>, backed by evidence they can't dismiss.</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>
        </div>

        {/* Back Button */}
        <motion.div 
          className="mt-20 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <motion.button
            onClick={onNavigateHome}
            className="bg-teal-700 text-white px-8 py-4 rounded-xl font-semibold hover:bg-teal-800 transition-colors duration-200 inline-flex items-center space-x-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Portfolio</span>
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}

export default CuralinkDetail