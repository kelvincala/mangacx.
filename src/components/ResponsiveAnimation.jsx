import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'

function ResponsiveAnimation({ 
  children, 
  className = '', 
  delay = 0, 
  mobileReduced = true,
  desktopReduced = false,
  ...props 
}) {
  const prefersReducedMotion = useReducedMotion()

  // Determine if we should reduce motion based on device and preferences
  const shouldReduceMotion = prefersReducedMotion || 
    (mobileReduced && window.innerWidth < 768) ||
    (desktopReduced && window.innerWidth >= 768)

  const animationProps = shouldReduceMotion ? {
    initial: { opacity: 1, y: 0 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0 }
  } : {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { 
      duration: 0.6, 
      ease: 'easeOut', 
      delay 
    }
  }

  return (
    <motion.div
      className={className}
      {...animationProps}
      {...props}
      style={{ 
        willChange: shouldReduceMotion ? 'auto' : 'opacity, transform',
        ...props.style 
      }}
    >
      {children}
    </motion.div>
  )
}

export default ResponsiveAnimation