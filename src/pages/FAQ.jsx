import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null)

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  const faqCategories = [
    {
      category: 'General',
      questions: [
        {
          question: "What is Mangacx and how does it work?",
          answer: "Mangacx is a customer support solution that combines AI-powered efficiency with human expertise. Our system uses advanced AI to handle routine inquiries and triage complex issues to trained human specialists, ensuring fast response times while maintaining high-quality, personalized support."
        },
        {
          question: "Is Mangacx suitable for my business size?",
          answer: "Yes, Mangacx is designed to scale with your business. Whether you're a startup with a few customers or an enterprise with thousands of daily interactions, our flexible pricing and service tiers can accommodate your needs."
        },
        {
          question: "How quickly can we get started with Mangacx?",
          answer: "Most businesses can be up and running within 48 hours of signing up. Our onboarding process includes system setup, team training, and integration with your existing tools to ensure a smooth transition."
        }
      ]
    },
    {
      category: 'AI + Human Support',
      questions: [
        {
          question: "How does the AI-human hybrid model work?",
          answer: "Our AI system handles routine inquiries, initial triage, and basic troubleshooting instantly. When complex, sensitive, or relationship-critical issues arise, they're seamlessly escalated to our trained human specialists who provide personalized, empathetic support."
        },
        {
          question: "What types of issues does AI handle vs. human agents?",
          answer: "AI handles routine inquiries, FAQs, password resets, basic troubleshooting, and initial ticket categorization. Human agents handle complex technical issues, sensitive customer concerns, urgent escalations, and relationship-building interactions."
        },
        {
          question: "Can we customize the AI responses?",
          answer: "Absolutely. We work with you to customize AI responses based on your brand voice, industry terminology, and specific customer needs. Our system learns and improves over time based on your feedback and customer interactions."
        }
      ]
    },
    {
      category: 'Pricing & Plans',
      questions: [
        {
          question: "What are your pricing plans?",
          answer: "We offer three main plans: Basic ($2,500/month), Professional ($5,000/month), and Enterprise ($10,000/month). Each plan includes different levels of features, support hours, and customization options. Custom enterprise solutions are also available."
        },
        {
          question: "Are there any setup fees or long-term contracts?",
          answer: "There are no setup fees and no long-term contracts required. We believe in earning your business every day, so you can cancel anytime with a 30-day notice. Our pricing is transparent with no hidden fees."
        },
        {
          question: "What's included in each pricing tier?",
          answer: "Basic includes AI triage and email support. Professional adds live chat, dedicated account management, and custom workflows. Enterprise includes 24/7 support, priority response times, custom SLAs, and advanced analytics."
        }
      ]
    },
    {
      category: 'Security & Compliance',
      questions: [
        {
          question: "How do you ensure data security and privacy?",
          answer: "We implement enterprise-grade security protocols including end-to-end encryption, secure data centers, regular security audits, and compliance with industry standards. Your customer data is always protected and never used for training without explicit permission."
        },
        {
          question: "Are you compliant with GDPR and other regulations?",
          answer: "Yes, we are fully GDPR compliant and can meet other regulatory requirements including HIPAA, SOC 2, and industry-specific standards. We provide documentation and support for compliance audits as needed."
        },
        {
          question: "Where is customer data stored?",
          answer: "Customer data is stored in secure, redundant data centers located in the US and EU. You can choose your preferred data region based on compliance requirements and performance needs."
        }
      ]
    },
    {
      category: 'Integration & Technology',
      questions: [
        {
          question: "Can Mangacx integrate with our existing tools?",
          answer: "Yes, we integrate seamlessly with popular CRM systems, helpdesk software, communication platforms, and e-commerce platforms. Our API allows for custom integrations, and we support webhooks for real-time data synchronization."
        },
        {
          question: "What channels do you support?",
          answer: "We support email, live chat, phone, social media, SMS, and in-app messaging. Our omnichannel approach ensures consistent support across all customer touchpoints with unified customer profiles and conversation history."
        },
        {
          question: "Do you provide analytics and reporting?",
          answer: "Yes, we provide comprehensive analytics including response times, resolution rates, customer satisfaction scores, team performance metrics, and custom reports. Our dashboard gives you real-time insights into your support operations."
        }
      ]
    },
    {
      category: 'Support & Service',
      questions: [
        {
          question: "What are your support hours?",
          answer: "Basic plans include business hours support (9 AM - 6 PM EST, Monday-Friday). Professional and Enterprise plans include 24/7 support with immediate response times. Live chat is available 24/7 on all plans."
        },
        {
          question: "How do you handle urgent issues?",
          answer: "Urgent issues are prioritized and escalated immediately to senior specialists. Enterprise plans include dedicated escalation paths and executive support for critical situations. We guarantee response times based on your service level agreement."
        },
        {
          question: "Can we get training for our team?",
          answer: "Yes, we provide comprehensive training for your team on using our platform, understanding AI capabilities, and working effectively with our support specialists. Ongoing training and best practices are included in Professional and Enterprise plans."
        }
      ]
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
              Frequently Asked Questions
            </h1>
            <p className="text-lg lg:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Find answers to common questions about our AI-powered customer support services and how we can help your business succeed.
            </p>
            
            {/* Quick Search */}
            <div className="max-w-2xl mx-auto">
              <div className="bg-white rounded-full shadow-lg p-2 border border-slate-200">
                <div className="flex items-center">
                  <svg className="w-6 h-6 text-slate-400 ml-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <input
                    type="text"
                    placeholder="Search questions..."
                    className="flex-1 bg-transparent border-none outline-none px-4 py-3 text-slate-900 placeholder-slate-500"
                  />
                  <motion.button
                    className="bg-primary-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-primary-700 transition-colors duration-200"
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

      {/* FAQ Categories */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Categories List */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold text-slate-900 mb-8">Browse by Category</h2>
              <div className="space-y-4">
                {faqCategories.map((category, index) => (
                  <div
                    key={category.category}
                    className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 border border-slate-200 cursor-pointer group"
                    onClick={() => {
                      // Scroll to first question in category
                      const element = document.getElementById(`category-${index}`)
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
                      }
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-slate-900 group-hover:text-primary-600 transition-colors duration-200">
                        {category.category}
                      </h3>
                      <div className="text-slate-500 group-hover:text-primary-600 transition-colors duration-200">
                        {category.questions.length} questions
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Contact CTA */}
            <motion.div
              className="bg-gradient-to-r from-primary-600 to-accent-600 text-white p-8 rounded-2xl shadow-lg"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h3 className="text-2xl font-bold mb-4">Still Have Questions?</h3>
              <p className="text-primary-100 mb-6">
                Our support team is here to help you with any questions or concerns.
              </p>
              <Link
                to="/contact"
                className="bg-white text-primary-600 px-6 py-3 rounded-lg font-semibold shadow-lg hover:bg-gray-100 transition-colors duration-200 inline-block"
              >
                Contact Us
              </Link>
            </motion.div>
          </div>

          {/* FAQ Content */}
          <motion.div
            className="space-y-8 mt-12"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {faqCategories.map((category, categoryIndex) => (
              <div key={category.category} id={`category-${categoryIndex}`}>
                <h3 className="text-2xl font-bold text-slate-900 mb-6 border-l-4 border-primary-600 pl-4">
                  {category.category}
                </h3>
                
                <div className="space-y-4">
                  {category.questions.map((faq, questionIndex) => {
                    const globalIndex = categoryIndex * 10 + questionIndex // Simple unique index
                    const isOpen = openIndex === globalIndex
                    
                    return (
                      <motion.div
                        key={faq.question}
                        className="bg-white border border-slate-200 rounded-lg overflow-hidden"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <button
                          className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-slate-50 transition-colors duration-200"
                          onClick={() => toggleAccordion(globalIndex)}
                        >
                          <span className="text-lg font-semibold text-slate-900">{faq.question}</span>
                          <motion.div
                            className="w-6 h-6 border-2 border-primary-600 rounded-full flex items-center justify-center group-hover:bg-primary-600 transition-all duration-300"
                            animate={{ rotate: isOpen ? 45 : 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <svg className="w-4 h-4 text-primary-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6l4 2" />
                            </svg>
                          </motion.div>
                        </button>
                        
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              className="px-6 pb-4"
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.3 }}
                            >
                              <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    )
                  })}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Additional Support Section */}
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
              Need More Help?
            </motion.h2>
            <motion.p
              className="text-lg text-slate-600 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Explore our other resources or get in touch with our team.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 border border-slate-200 text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="w-16 h-16 bg-primary-100 text-primary-600 rounded-xl flex items-center justify-center text-2xl mx-auto mb-6">
                📚
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Knowledge Base</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Comprehensive guides and tutorials to help you get the most out of Mangacx.
              </p>
              <Link
                to="/help-center"
                className="text-primary-600 font-semibold hover:text-primary-700 transition-colors duration-200"
              >
                Browse Articles →
              </Link>
            </motion.div>

            <motion.div
              className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 border border-slate-200 text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="w-16 h-16 bg-accent-100 text-accent-600 rounded-xl flex items-center justify-center text-2xl mx-auto mb-6">
                💬
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Live Chat</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Connect with our support team in real-time for immediate assistance.
              </p>
              <button
                className="text-accent-600 font-semibold hover:text-accent-700 transition-colors duration-200"
                onClick={() => {
                  // Simulate chat opening
                  alert('Live chat would open here')
                }}
              >
                Start Chat →
              </button>
            </motion.div>

            <motion.div
              className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 border border-slate-200 text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="w-16 h-16 bg-cyan-100 text-cyan-600 rounded-xl flex items-center justify-center text-2xl mx-auto mb-6">
                📧
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Email Support</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Send us a detailed message and receive a comprehensive response.
              </p>
              <Link
                to="/contact"
                className="text-cyan-600 font-semibold hover:text-cyan-700 transition-colors duration-200"
              >
                Contact Us →
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-accent-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-white">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-primary-100 leading-relaxed">
              Join hundreds of businesses that have transformed their customer support with Mangacx.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold shadow-lg hover:bg-gray-100 transition-colors duration-200 text-lg"
              >
                Book a Demo
              </Link>
              <Link
                to="/services"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition-colors duration-200 text-lg"
              >
                View Services
              </Link>
            </div>

            <div className="text-primary-200 text-sm">
              No long-term contracts • 30-day satisfaction guarantee • Expert implementation support
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default FAQ
