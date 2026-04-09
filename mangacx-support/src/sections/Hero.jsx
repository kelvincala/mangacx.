import { motion } from 'framer-motion'
import AnimatedText from '../components/AnimatedText'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Fixed Premium Geometric Background */}
      <div className="premium-bg">
        <div className="geometric-shape shape-1"></div>
        <div className="geometric-shape shape-2"></div>
        <div className="geometric-shape shape-3"></div>
        <div className="geometric-polygon"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="space-y-4">
              <AnimatedText
                as="h1"
                className="text-4xl lg:text-6xl font-bold text-premium-text leading-tight"
                delay={0.2}
              >
                Get 90% of Customer Issues Resolved in Under 15 Minutes — Without Hiring a Full Support Team
              </AnimatedText>
              <AnimatedText
                as="p"
                className="text-xl lg:text-2xl text-premium-muted leading-relaxed"
                delay={0.4}
              >
                B2B companies and SaaS businesses: Stop losing customers to slow, inconsistent support. Our dedicated CX team with AI-powered triage delivers enterprise-grade service without the overhead.
              </AnimatedText>
            </div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <motion.button
                className="premium-button text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 400 }}
                onClick={() => {
                  const section = document.getElementById('offer');
                  if (section) {
                    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
              >
                Book a Call
              </motion.button>
              <motion.button
                className="premium-card px-8 py-4 rounded-full text-lg font-semibold border border-premium-border hover:border-premium-accent transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400 }}
                onClick={() => {
                  const section = document.getElementById('problem');
                  if (section) {
                    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
              >
                See the Problem
              </motion.button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              className="bg-premium-surface border border-premium-border p-6 rounded-xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: 1.0 }}
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-3 h-3 bg-premium-accent rounded-full"></div>
                <span className="font-semibold text-premium-text">Trusted by growing businesses</span>
              </div>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div><strong className="text-premium-accent">15 min</strong> avg response</div>
                <div><strong className="text-premium-accent2">90%</strong> first-contact resolution</div>
                <div><strong className="text-premium-accent3">24/7</strong> multichannel support</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Floating Support Card */}
          <motion.div
            className="hidden lg:block"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
            animate={{ y: [0, -10, 0] }}
          >
            <div className="premium-card p-8 bg-gradient-to-br from-white to-premium-surface shadow-2xl">
              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-premium-accent rounded-full animate-pulse"></div>
                  <span className="text-premium-muted text-sm font-medium">Enterprise-Grade Support</span>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-premium-text">Your Customer Service, Amplified</h3>
                  <p className="text-premium-muted leading-relaxed">
                    We handle the complexity so you can focus on growth. Dedicated specialists, AI-powered efficiency, zero hiring headaches.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="text-center p-4 bg-white rounded-lg">
                    <div className="text-2xl font-bold text-premium-accent">15 min</div>
                    <div className="text-premium-muted">Avg Response</div>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg">
                    <div className="text-2xl font-bold text-premium-accent2">90%</div>
                    <div className="text-premium-muted">First Contact Resolution</div>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg">
                    <div className="text-2xl font-bold text-premium-accent3">24/7</div>
                    <div className="text-premium-muted">Multichannel</div>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg">
                    <div className="text-2xl font-bold text-premium-text">Zero</div>
                    <div className="text-premium-muted">Hiring Overhead</div>
                  </div>
                </div>

                <motion.button
                  className="w-full premium-button text-white py-3 rounded-full font-semibold shadow-lg"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 400 }}
                  onClick={() => {
                    const section = document.getElementById('offer');
                    if (section) {
                      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                >
                  Book Your Strategy Call
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}