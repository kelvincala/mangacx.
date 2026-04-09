import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import CategoryCard from '../components/CategoryCard'

export default function HelpCenter() {
  const categories = [
    {
      icon: '🔐',
      title: 'Account Help',
      description: 'Password resets, account access, and security settings'
    },
    {
      icon: '💳',
      title: 'Billing Support',
      description: 'Invoices, payments, and subscription management'
    },
    {
      icon: '🛠️',
      title: 'Technical Assistance',
      description: 'Troubleshooting, error resolution, and system issues'
    },
    {
      icon: '📋',
      title: 'Service Requests',
      description: 'Feature requests, custom solutions, and consultations'
    },
    {
      icon: '❓',
      title: 'General Questions',
      description: 'Product information, policies, and general inquiries'
    },
    {
      icon: '📞',
      title: 'Contact Support',
      description: 'Direct support channels and escalation options'
    }
  ]

  return (
    <AnimatedSection id="help-center" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <motion.h2
            className="text-4xl lg:text-5xl font-bold text-premium-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            Knowledge Base & Help Center
          </motion.h2>
          <motion.p
            className="text-xl text-premium-muted max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Find answers quickly in our comprehensive knowledge base. Everything you need, organized and easy to find.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <CategoryCard
              key={category.title}
              icon={category.icon}
              title={category.title}
              description={category.description}
              delay={index * 0.1}
            />
          ))}
        </div>

        {/* Search and Support Info */}
        <motion.div
          className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="premium-card p-8">
            <h3 className="text-2xl font-bold text-premium-text mb-4">Can't Find What You Need?</h3>
            <p className="text-premium-muted mb-6">
              Our search function helps you find specific answers quickly. Type in keywords related to your issue.
            </p>
            <div className="bg-white rounded-full shadow-lg p-2 premium-input">
              <div className="flex items-center">
                <svg className="w-6 h-6 text-premium-muted ml-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search our knowledge base..."
                  className="flex-1 bg-transparent border-none outline-none px-4 py-3 text-premium-text placeholder-premium-muted"
                />
                <motion.button
                  className="premium-button text-white px-6 py-3 rounded-full font-semibold shadow-lg"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 400 }}
                >
                  Search
                </motion.button>
              </div>
            </div>
          </div>

          <div className="premium-card p-8">
            <h3 className="text-2xl font-bold text-premium-text mb-4">Need Personalized Help?</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-premium-accent rounded-full animate-pulse"></div>
                <span className="text-premium-muted">Live chat available 24/7</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-premium-accent2 rounded-full animate-pulse"></div>
                <span className="text-premium-muted">Email support within 2 hours</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-premium-accent3 rounded-full animate-pulse"></div>
                <span className="text-premium-muted">Phone support during business hours</span>
              </div>
            </div>
            <motion.button
              className="mt-6 premium-button text-white px-8 py-3 rounded-full font-semibold shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              Get Personalized Help
            </motion.button>
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  )
}