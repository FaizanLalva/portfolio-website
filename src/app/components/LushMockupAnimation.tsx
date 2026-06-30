import { motion } from 'framer-motion'
import lushMockup from 'figma:asset/c82822b40ab451b288038226a539945db3400fa1.png'

const LOOP_DURATION = 10

const loopTransition = {
  duration: LOOP_DURATION,
  repeat: Infinity,
  ease: [0.45, 0, 0.2, 1] as const,
  times: [0, 0.12, 0.2, 0.21, 0.23, 0.38, 0.48, 0.88, 1],
}

const LushMockupAnimation = () => {
  return (
    <div className="relative w-full h-full overflow-hidden" aria-label="Lush AI tablet mockup">
      {/* Single mockup — pan & zoom between the two tablets */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={{
          scale: [1, 1.72, 1.72, 1.68, 1.72, 1.72, 1.72, 1.72, 1],
          x: ['0%', '9%', '9%', '9%', '9%', '-26%', '-26%', '-26%', '0%'],
        }}
        transition={loopTransition}
      >
        <img
          src={lushMockup}
          alt="Lush AI tablet mockup"
          draggable={false}
          className="w-full h-full object-cover select-none"
        />
      </motion.div>

      {/* Invisible hotspot over the real BEGIN button — only active while on landing screen */}
      <motion.div
        className="absolute z-10 rounded-full pointer-events-auto"
        style={{
          bottom: '22%',
          left: '50%',
          width: '28%',
          height: '7%',
          translateX: '-50%',
        }}
        animate={{
          opacity: [0, 1, 1, 1, 1, 0, 0, 0, 0],
          scale: [1, 1, 1, 0.96, 1, 1, 1, 1, 1],
          x: ['0%', '9%', '9%', '9%', '9%', '-26%', '-26%', '-26%', '0%'],
        }}
        transition={loopTransition}
        whileHover={{
          scale: 1.02,
          boxShadow:
            '0 8px 28px -4px rgba(255,255,255,0.55), 0 4px 14px -2px rgba(0,0,0,0.15)',
        }}
        onClick={(e) => e.stopPropagation()}
        aria-hidden
      />

      {/* Soft vignette while zoomed — keeps focus on the active tablet */}
      <motion.div
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.35)_100%)]"
        animate={{ opacity: [0, 0.55, 0.55, 0.55, 0.55, 0.55, 0.55, 0.55, 0] }}
        transition={loopTransition}
      />

      {/* Subtle shimmer across results screen — simulates AI loading products */}
      <motion.div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        animate={{ opacity: [0, 0, 0, 0, 0, 1, 0, 0, 0] }}
        transition={loopTransition}
      >
        <motion.div
          className="absolute top-[28%] right-[6%] w-[38%] h-[44%] overflow-hidden rounded-sm"
          animate={{ opacity: [0, 0, 0, 0, 0, 1, 0, 0, 0] }}
          transition={loopTransition}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent"
            animate={{ x: ['-120%', '120%'] }}
            transition={{
              duration: LOOP_DURATION,
              repeat: Infinity,
              ease: 'easeInOut',
              times: [0, 0, 0, 0, 0, 0.42, 0.48, 1, 1],
            }}
          />
        </motion.div>
      </motion.div>
    </div>
  )
}

export default LushMockupAnimation
