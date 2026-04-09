import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section id="home" className="py-32 section-primary relative overflow-hidden">
      <div className="section-container relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Premium AI-Tech Header */}
          <motion.div
            className="ai-panel p-8 mb-8 border border-slate-200/40"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.h1
              className="text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="gradient-text">AI-Powered Customer Support</span>
              <br />
              Enterprise-Grade Service
            </motion.h1>
            
            <motion.p
              className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              B2B companies and SaaS businesses: Stop losing customers to slow, inconsistent support. 
              Our dedicated CX team with AI-powered triage delivers enterprise-grade service without the overhead.
            </motion.p>
          </motion.div>

          {/* Premium CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <motion.button
              className="btn-primary text-lg font-semibold"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const section = document.getElementById('offer');
                if (section) {
                  section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
            >
              Book a Consultation
            </motion.button>
            <motion.button
              className="btn-secondary text-lg font-semibold"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const section = document.getElementById('problem');
                if (section) {
                  section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
            >
              Explore Solutions
            </motion.button>
          </motion.div>

          {/* Premium Trust Indicators */}
          <motion.div
            className="flex flex-wrap gap-8 justify-center items-center pt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <div className="flex items-center space-x-3 text-slate-600 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full border border-slate-200/40">
              <div className="w-3 h-3 bg-emerald-500 rounded-full shadow-lg"></div>
              <span className="text-sm font-medium">24/7 AI-Powered Support</span>
            </div>
            <div className="flex items-center space-x-3 text-slate-600 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full border border-slate-200/40">
              <div className="w-3 h-3 bg-primary-500 rounded-full shadow-lg"></div>
              <span className="text-sm font-medium">Enterprise Security</span>
            </div>
            <div className="flex items-center space-x-3 text-slate-600 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full border border-slate-200/40">
              <div className="w-3 h-3 bg-accent-600 rounded-full shadow-lg"></div>
              <span className="text-sm font-medium">90%+ Satisfaction Rate</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
