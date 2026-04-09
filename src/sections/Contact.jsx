import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'

export default function Contact() {
  return (
    <AnimatedSection id="contact" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Contact Form */}
          <motion.div
            className="premium-card p-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-premium-text mb-6">Get Support</h2>
            <p className="text-premium-muted mb-8">
              Fill out the form below and our support team will get back to you as soon as possible.
            </p>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-premium-muted mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="premium-input w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-premium-accent focus:border-transparent transition-all"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-premium-muted mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="premium-input w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-premium-accent focus:border-transparent transition-all"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-premium-muted mb-2">
                    Company
                  </label>
                  <input
                    type="text"
                    id="company"
                    className="premium-input w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-premium-accent focus:border-transparent transition-all"
                    placeholder="Your company name"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-premium-muted mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    className="premium-input w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-premium-accent focus:border-transparent transition-all"
                    placeholder="Brief description"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-premium-muted mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={6}
                  className="premium-input w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-premium-accent focus:border-transparent transition-all resize-none"
                  placeholder="Please describe your issue or question in detail..."
                ></textarea>
              </div>
              
              <motion.button
                type="submit"
                className="premium-button text-white px-8 py-3 rounded-full text-lg font-semibold shadow-lg w-full"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                Submit Request
              </motion.button>
            </form>
          </motion.div>

          {/* Support Information */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div>
              <h2 className="text-3xl font-bold text-premium-text mb-6">Support Information</h2>
              <p className="text-premium-muted leading-relaxed">
                We're here to help you succeed. Choose the support channel that works best for you.
              </p>
            </div>

            {/* Support Channels */}
            <div className="space-y-6">
              <motion.div
                className="premium-card p-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: 0.4 }}
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-premium-accent to-premium-accent2 rounded-full flex items-center justify-center text-white text-xl">
                    📧
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-premium-text">Email Support</h3>
                    <p className="text-premium-muted">support@mangacx.com</p>
                    <p className="text-sm text-premium-muted mt-1">Response within 2 hours</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="premium-card p-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: 0.5 }}
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-premium-accent2 to-premium-accent3 rounded-full flex items-center justify-center text-white text-xl">
                    💬
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-premium-text">Live Chat</h3>
                    <p className="text-premium-muted">Available 24/7</p>
                    <p className="text-sm text-premium-muted mt-1">Instant response</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="premium-card p-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: 0.6 }}
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-premium-accent3 to-premium-accent rounded-full flex items-center justify-center text-white text-xl">
                    📞
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-premium-text">Phone Support</h3>
                    <p className="text-premium-muted">+1 (555) 123-4567</p>
                    <p className="text-sm text-premium-muted mt-1">Business hours: 9 AM - 6 PM EST</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Response Times */}
            <motion.div
              className="premium-card p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, delay: 0.7 }}
            >
              <h3 className="text-lg font-semibold text-premium-text mb-4">Response Times</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-premium-muted">Live Chat:</span>
                  <span className="ml-2 font-semibold text-premium-accent">Instant</span>
                </div>
                <div>
                  <span className="text-premium-muted">Email:</span>
                  <span className="ml-2 font-semibold text-premium-accent2">2 hours</span>
                </div>
                <div>
                  <span className="text-premium-muted">Phone:</span>
                  <span className="ml-2 font-semibold text-premium-accent3">Immediate</span>
                </div>
                <div>
                  <span className="text-premium-muted">Tickets:</span>
                  <span className="ml-2 font-semibold text-premium-text">4 hours</span>
                </div>
              </div>
            </motion.div>

            {/* Availability */}
            <motion.div
              className="premium-card p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, delay: 0.8 }}
            >
              <h3 className="text-lg font-semibold text-premium-text mb-4">Availability</h3>
              <div className="flex items-center space-x-3 text-premium-muted">
                <div className="w-3 h-3 bg-premium-accent rounded-full animate-pulse"></div>
                <span>24/7 Live Chat & Email</span>
              </div>
              <div className="flex items-center space-x-3 text-premium-muted mt-2">
                <div className="w-3 h-3 bg-premium-accent2 rounded-full"></div>
                <span>Phone: 9 AM - 6 PM EST, Mon-Fri</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  )
}