import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const HelpCenter = () => {
  const categories = [
    {
      icon: '🔐',
      title: 'Account Management',
      description: 'Password resets, account access, security settings, and user management.',
      articles: [
        'How to reset your password',
        'Setting up two-factor authentication',
        'Managing user permissions',
        'Account security best practices'
      ],
      color: 'from-emerald-600 to-emerald-700'
    },
    {
      icon: '💳',
      title: 'Billing & Subscriptions',
      description: 'Invoices, payments, subscription management, and billing inquiries.',
      articles: [
        'Understanding your invoice',
        'Changing your billing cycle',
        'Adding payment methods',
        'Canceling or upgrading your plan'
      ],
      color: 'from-emerald-600 to-emerald-700'
    },
    {
      icon: '⚙️',
      title: 'Technical Support',
      description: 'Troubleshooting, error resolution, system issues, and integration help.',
      articles: [
        'Common error messages and solutions',
        'API integration guide',
        'Performance optimization tips',
        'System requirements and compatibility'
      ],
      color: 'from-slate-600 to-slate-700'
    },
    {
      icon: '📊',
      title: 'Analytics & Reporting',
      description: 'Understanding metrics, generating reports, and data analysis.',
      articles: [
        'Reading your support metrics',
        'Creating custom reports',
        'Exporting data to CSV',
        'Setting up performance dashboards'
      ],
      color: 'from-slate-600 to-slate-700'
    },
    {
      icon: '🔄',
      title: 'Workflow Automation',
      description: 'Setting up automated workflows, triggers, and custom rules.',
      articles: [
        'Creating your first workflow',
        'Setting up escalation rules',
        'Automating ticket routing',
        'Custom field configuration'
      ],
      color: 'from-emerald-600 to-emerald-700'
    },
    {
      icon: '👥',
      title: 'Team Collaboration',
      description: 'Collaboration tools, team management, and communication features.',
      articles: [
        'Setting up team channels',
        'Collaborative ticket handling',
        'Internal notes and comments',
        'Team performance tracking'
      ],
      color: 'from-emerald-600 to-emerald-700'
    }
  ]

  const popularArticles = [
    {
      title: 'Getting Started with Mangacx',
      description: 'A comprehensive guide to setting up and using Mangacx for your business.',
      category: 'Getting Started',
      time: '10 min read'
    },
    {
      title: 'Best Practices for Customer Support',
      description: 'Industry-leading practices to improve your customer support operations.',
      category: 'Best Practices',
      time: '15 min read'
    },
    {
      title: 'Integrating with Your Existing Tools',
      description: 'Step-by-step guide to connecting Mangacx with your current software stack.',
      category: 'Integration',
      time: '8 min read'
    },
    {
      title: 'Understanding Support Metrics',
      description: 'Learn how to interpret and improve your support team\'s performance metrics.',
      category: 'Analytics',
      time: '12 min read'
    }
  ]

  const supportOptions = [
    {
      icon: '💬',
      title: 'Live Chat',
      description: 'Connect with our support team in real-time.',
      availability: '24/7',
      action: 'Start Chat'
    },
    {
      icon: '📧',
      title: 'Email Support',
      description: 'Send us a detailed message and get a response.',
      availability: 'Within 2 hours',
      action: 'Send Email'
    },
    {
      icon: '📞',
      title: 'Phone Support',
      description: 'Speak directly with a support specialist.',
      availability: '9 AM - 6 PM EST',
      action: 'Call Us'
    },
    {
      icon: '📚',
      title: 'Knowledge Base',
      description: 'Find answers in our comprehensive documentation.',
      availability: '24/7',
      action: 'Browse Articles'
    }
  ]

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900">
              Help Center
            </h1>
            <p className="text-lg lg:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Find answers quickly in our comprehensive knowledge base. Everything you need to succeed with Mangacx, organized and easy to find.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="bg-white rounded-full shadow-lg p-2 border border-slate-200">
                <div className="flex items-center">
                  <svg className="w-6 h-6 text-slate-400 ml-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <input
                    type="text"
                    placeholder="Search our knowledge base..."
                    className="flex-1 bg-transparent border-none outline-none px-4 py-3 text-slate-900 placeholder-slate-500"
                  />
                  <motion.button
                    className="bg-emerald-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-emerald-700 transition-colors duration-200"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                  >
                    Search
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Popular Articles */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <motion.h2
              className="text-3xl lg:text-4xl font-bold text-slate-900"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6 }}
            >
              Popular Articles
            </motion.h2>
            <motion.p
              className="text-lg text-slate-600 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Start here to get the most out of your Mangacx experience.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {popularArticles.map((article, index) => (
              <motion.div
                key={article.title}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 border border-slate-200 cursor-pointer group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ translateY: -4 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-emerald-100 text-emerald-800">
                    {article.category}
                  </span>
                  <span className="text-sm text-slate-500">{article.time}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors duration-200">
                  {article.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">{article.description}</p>
                <div className="mt-4 flex items-center space-x-2 text-emerald-600 font-semibold">
                  <span>Read Article</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <motion.h2
              className="text-3xl lg:text-4xl font-bold text-slate-900"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6 }}
            >
              Browse by Category
            </motion.h2>
            <motion.p
              className="text-lg text-slate-600 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Explore our comprehensive guides organized by topic.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <motion.div
                key={category.title}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 border border-slate-200 group cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ translateY: -4 }}
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${category.color} text-white rounded-xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-emerald-600 transition-colors duration-200">{category.title}</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">{category.description}</p>
                <div className="space-y-2">
                  {category.articles.map((article, articleIndex) => (
                    <div key={articleIndex} className="flex items-center space-x-3 text-slate-600 group-hover:text-slate-900 transition-colors duration-200">
                      <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
                      <span className="text-sm">{article}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-sm text-slate-500">{category.articles.length} articles</span>
                  <div className="flex items-center space-x-2 text-emerald-600 font-semibold group-hover:text-emerald-700 transition-colors duration-200">
                    <span>View All</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Support Options */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <motion.h2
              className="text-3xl lg:text-4xl font-bold text-slate-900"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6 }}
            >
              Need Personalized Help?
            </motion.h2>
            <motion.p
              className="text-lg text-slate-600 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Our support team is here to help you with any questions or issues.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {supportOptions.map((option, index) => (
              <motion.div
                key={option.title}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 border border-slate-200 text-center group cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ translateY: -4 }}
              >
                <div className="w-16 h-16 bg-slate-100 text-slate-900 rounded-xl flex items-center justify-center text-2xl mx-auto mb-6 group-hover:bg-emerald-100 group-hover:text-emerald-600 transition-colors duration-200">
                  {option.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors duration-200">{option.title}</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">{option.description}</p>
                <div className="flex items-center justify-center space-x-4 text-sm text-slate-500 mb-6">
                  <span className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span>Available</span>
                  </span>
                  <span className="font-medium">{option.availability}</span>
                </div>
                <motion.button
                  className="bg-emerald-600 text-white px-6 py-2 rounded-full font-semibold shadow-lg hover:bg-emerald-700 transition-colors duration-200 group-hover:scale-105 transition-transform duration-200"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 400 }}
                >
                  {option.action}
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-emerald-600 to-emerald-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-white">
              Still Need Help?
            </h2>
            <p className="text-xl text-emerald-100 leading-relaxed">
              Our support team is available 24/7 to assist you with any questions or issues you may have.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-white text-emerald-600 px-8 py-4 rounded-lg font-semibold shadow-lg hover:bg-gray-100 transition-colors duration-200 text-lg"
              >
                Contact Support
              </Link>
              <Link
                to="/"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-emerald-600 transition-colors duration-200 text-lg"
              >
                Back to Home
              </Link>
            </div>

            <div className="text-emerald-200 text-sm">
              24/7 Support Available • Fast Response Times • Expert Assistance
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default HelpCenter