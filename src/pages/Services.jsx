import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const Services = () => {
  const services = [
    {
      icon: '🤖👥',
      title: 'AI + Human Customer Support',
      description: 'Our flagship service combines AI-powered triage with expert human agents to deliver fast, personalized support at scale.',
      features: [
        'AI handles routine inquiries instantly',
        'Human specialists for complex issues',
        'Seamless handoff between systems',
        '24/7 availability with human backup'
      ],
      color: 'from-emerald-600 to-emerald-700'
    },
    {
      icon: '💬📧',
      title: 'Live Chat and Email Support',
      description: 'Multi-channel support that meets your customers where they are, with consistent quality across all touchpoints.',
      features: [
        'Real-time chat support',
        'Professional email responses',
        'Social media monitoring',
        'Unified customer view'
      ],
      color: 'from-emerald-600 to-emerald-700'
    },
    {
      icon: '⚙️🔧',
      title: 'Technical and Billing Support',
      description: 'Specialized teams trained in your products and services to handle complex technical issues and billing inquiries.',
      features: [
        'Product-specific training',
        'Technical troubleshooting',
        'Billing dispute resolution',
        'Escalation management'
      ],
      color: 'from-slate-600 to-slate-700'
    },
    {
      icon: '📈🚀',
      title: 'Escalation Management',
      description: 'Dedicated escalation specialists who handle high-priority cases with urgency and expertise.',
      features: [
        'Priority case handling',
        'Senior agent support',
        'Executive escalation paths',
        'Rapid resolution protocols'
      ],
      color: 'from-slate-600 to-slate-700'
    },
    {
      icon: '👥🎯',
      title: 'Dedicated Support Teams',
      description: 'Your own team of support specialists who become experts in your business and customers.',
      features: [
        'Team dedicated to your account',
        'Deep product knowledge',
        'Customer relationship management',
        'Performance reporting'
      ],
      color: 'from-emerald-600 to-emerald-700'
    },
    {
      icon: '📊🔄',
      title: 'Support Operations Optimization',
      description: 'Continuous improvement of your support processes to maximize efficiency and customer satisfaction.',
      features: [
        'Process analysis and optimization',
        'Performance metrics tracking',
        'Quality assurance programs',
        'Technology integration'
      ],
      color: 'from-emerald-600 to-emerald-700'
    }
  ]

  const industries = [
    {
      icon: '🏢',
      title: 'B2B SaaS Companies',
      description: 'Scale support operations alongside product growth without hiring overhead.'
    },
    {
      icon: '🛒',
      title: 'E-commerce Brands',
      description: 'Handle seasonal spikes and complex customer inquiries efficiently.'
    },
    {
      icon: '💼',
      title: 'Professional Services',
      description: 'Focus on billable work while we handle client support needs.'
    },
    {
      icon: '🚀',
      title: 'Startups & Scale-ups',
      description: 'Enterprise-grade support on a startup budget and timeline.'
    }
  ]

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="py-20">
        <div className="section-container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h1 className="section-title">
              Comprehensive Customer Support Services
            </h1>
            <p className="section-subtitle max-w-3xl mx-auto">
              From AI-powered efficiency to human expertise, we offer tailored support solutions 
              that scale with your business and exceed customer expectations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="btn-primary text-lg px-8 py-4"
              >
                Get Started
              </Link>
              <Link
                to="/"
                className="btn-secondary text-lg px-8 py-4"
              >
                See Our Approach
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="section-container">
          <div className="section-header">
            <motion.h2
              className="section-title"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6 }}
            >
              Our Service Offerings
            </motion.h2>
            <motion.p
              className="section-subtitle"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Each service is designed to work seamlessly together, creating a comprehensive support ecosystem 
              that grows with your business needs.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                className="card p-8 group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${service.color} text-white rounded-xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3 text-slate-600">
                      <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Link
                    to="/contact"
                    className="inline-flex items-center space-x-2 text-emerald-600 font-semibold hover:text-emerald-700 transition-colors duration-200"
                  >
                    <span>Learn More</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Solutions */}
      <section className="py-20">
        <div className="section-container">
          <div className="section-header">
            <motion.h2
              className="section-title"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6 }}
            >
              Industry-Specific Solutions
            </motion.h2>
            <motion.p
              className="section-subtitle"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              We understand that different industries have unique support challenges. Our solutions are tailored 
              to meet the specific needs of your sector.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {industries.map((industry, index) => (
              <motion.div
                key={industry.title}
                className="card p-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-slate-100 text-slate-900 rounded-xl flex items-center justify-center text-2xl">
                    {industry.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{industry.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{industry.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Comparison */}
      <section className="py-20">
        <div className="section-container">
          <div className="section-header">
            <motion.h2
              className="section-title"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6 }}
            >
              Service Comparison
            </motion.h2>
            <motion.p
              className="section-subtitle"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Compare our service levels to find the perfect fit for your business needs.
            </motion.p>
          </div>

          <div className="card overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-4 bg-slate-50 border-b border-slate-200">
              <div className="p-6">
                <h3 className="font-bold text-slate-900">Features</h3>
              </div>
              {[
                { name: 'Basic', color: 'emerald', price: '$2,500/mo' },
                { name: 'Professional', color: 'emerald', price: '$5,000/mo' },
                { name: 'Enterprise', color: 'emerald', price: '$10,000/mo' },
                { name: 'Custom', color: 'slate', price: 'Contact Us' }
              ].map((plan) => (
                <div key={plan.name} className="p-6 text-center">
                  <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold bg-${plan.color}-100 text-${plan.color}-800 mb-2`}>
                    {plan.name}
                  </div>
                  <div className="text-2xl font-bold text-slate-900">{plan.price}</div>
                </div>
              ))}
            </div>
            
            <div className="divide-y divide-slate-200">
              {[
                { feature: 'AI-Powered Triage', basic: '✓', professional: '✓', enterprise: '✓', custom: '✓' },
                { feature: 'Human Support Agents', basic: '✓', professional: '✓', enterprise: '✓', custom: '✓' },
                { feature: '24/7 Availability', basic: '✗', professional: '✓', enterprise: '✓', custom: '✓' },
                { feature: 'Dedicated Account Manager', basic: '✗', professional: '✓', enterprise: '✓', custom: '✓' },
                { feature: 'Custom Workflows', basic: '✗', professional: '✓', enterprise: '✓', custom: '✓' },
                { feature: 'Advanced Analytics', basic: '✗', professional: '✓', enterprise: '✓', custom: '✓' },
                { feature: 'Priority Support', basic: '✗', professional: '✗', enterprise: '✓', custom: '✓' },
                { feature: 'Custom SLAs', basic: '✗', professional: '✗', enterprise: '✓', custom: '✓' }
              ].map((row, index) => (
                <div key={row.feature} className="grid grid-cols-1 lg:grid-cols-5 p-6">
                  <div className="font-medium text-slate-900">{row.feature}</div>
                  <div className="text-center text-slate-600">{row.basic}</div>
                  <div className="text-center text-slate-600">{row.professional}</div>
                  <div className="text-center text-slate-600">{row.enterprise}</div>
                  <div className="text-center text-slate-600">{row.custom}</div>
                </div>
              ))}
            </div>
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
              Ready to Scale Your Customer Support?
            </h2>
            <p className="text-xl text-emerald-100 leading-relaxed">
              Let's discuss which service package is perfect for your business needs and goals.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-white text-emerald-600 px-8 py-4 rounded-lg font-semibold shadow-lg hover:bg-gray-100 transition-colors duration-200 text-lg"
              >
                Schedule Consultation
              </Link>
              <Link
                to="/"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-emerald-600 transition-colors duration-200 text-lg"
              >
                View All Services
              </Link>
            </div>

            <div className="text-emerald-200 text-sm">
              No long-term contracts • 30-day satisfaction guarantee • Custom solutions available
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Services