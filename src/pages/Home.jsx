import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const Home = () => {
  const benefits = [
    {
      icon: '',
      title: 'AI-Powered Efficiency',
      description: 'Smart triage and routing that handles routine inquiries instantly, freeing your team for complex issues.'
    },
    {
      icon: '',
      title: 'Human Expertise',
      description: 'Trained specialists who handle sensitive, urgent, and relationship-critical customer interactions.'
    },
    {
      icon: '',
      title: 'Operational Reliability',
      description: 'Structured workflows and quality assurance processes that ensure consistent service delivery.'
    }
  ]

  const stats = [
    { label: 'Response Time', value: '15 minutes', trend: '+90%' },
    { label: 'First Contact Resolution', value: '90%', trend: '+75%' },
    { label: 'Customer Satisfaction', value: '95%+', trend: '+85%' },
    { label: 'Cost Savings', value: '40-60%', trend: '+50%' }
  ]

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="py-20">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 leading-tight">
                  AI-powered customer support backed by a real support team.
                </h1>
                <p className="text-lg lg:text-xl text-slate-600 leading-relaxed">
                  Mangacx helps businesses scale customer service with AI-assisted workflows, trained human agents, 
                  and structured support operations built for speed, quality, and reliability.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/contact"
                  className="btn-primary text-lg px-8 py-4"
                >
                  Book a Call
                </Link>
                <Link
                  to="/services"
                  className="btn-secondary text-lg px-8 py-4"
                >
                  Explore Services
                </Link>
              </div>

              {/* Trust indicators */}
              <div className="flex flex-wrap gap-6 pt-4">
                <div className="flex items-center space-x-2 text-slate-500">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span className="text-sm">24/7 Support Available</span>
                </div>
                <div className="flex items-center space-x-2 text-slate-500">
                  <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
                  <span className="text-sm">Enterprise Security</span>
                </div>
                <div className="flex items-center space-x-2 text-slate-500">
                  <div className="w-2 h-2 bg-emerald-700 rounded-full"></div>
                  <span className="text-sm">90%+ Satisfaction Rate</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="card p-8">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                      <span className="font-medium text-slate-900">Live Chat Active</span>
                    </div>
                    <span className="text-sm text-slate-500">24/7</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-50 rounded-lg">
                      <div className="text-2xl font-bold text-slate-900">15m</div>
                      <div className="text-sm text-slate-600">Avg Response</div>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-lg">
                      <div className="text-2xl font-bold text-slate-900">90%</div>
                      <div className="text-sm text-slate-600">First Contact Resolution</div>
                    </div>
                  </div>
                  <div className="p-4 bg-gradient-to-r from-emerald-50 to-emerald-100 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-medium text-slate-900">Customer Satisfaction</div>
                        <div className="text-lg font-bold text-slate-900">95%+</div>
                      </div>
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                        <span className="text-emerald-600 font-bold">✓</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Mangacx Section */}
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
              Why Companies Choose Mangacx
            </motion.h2>
            <motion.p
              className="section-subtitle"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              We combine cutting-edge AI with human expertise to deliver customer support that's fast, reliable, and scalable.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                className="card p-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-4">{benefit.title}</h3>
                <p className="text-slate-600 leading-relaxed">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI + Human Team Section */}
      <section className="py-20">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900">
                The Perfect Balance of AI and Human Support
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Our hybrid model leverages AI for speed and efficiency while ensuring human agents handle complex, 
                sensitive, and relationship-critical interactions with empathy and expertise.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-4 p-4 bg-slate-50 rounded-lg">
                  <div className="w-8 h-8 bg-emerald-600 text-white rounded-full flex items-center justify-center font-semibold">AI</div>
                  <div>
                    <h4 className="font-semibold text-slate-900">AI Handles</h4>
                    <ul className="text-slate-600 text-sm space-y-1">
                      <li>• Routine inquiries and FAQs</li>
                      <li>• Initial triage and routing</li>
                      <li>• Repetitive tasks and workflows</li>
                      <li>• 24/7 basic support</li>
                    </ul>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4 p-4 bg-slate-50 rounded-lg">
                  <div className="w-8 h-8 bg-emerald-700 text-white rounded-full flex items-center justify-center font-semibold">HUMAN</div>
                  <div>
                    <h4 className="font-semibold text-slate-900">Humans Handle</h4>
                    <ul className="text-slate-600 text-sm space-y-1">
                      <li>• Complex technical issues</li>
                      <li>• Sensitive customer concerns</li>
                      <li>• Urgent escalation cases</li>
                      <li>• Relationship building</li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="card p-8"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">Hybrid Workflow</h3>
                    <p className="text-slate-600 text-sm">Seamless handoff between AI and human agents</p>
                  </div>
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-2xl">🔄</span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-3 h-3 bg-emerald-600 rounded-full"></div>
                    <span className="text-slate-700">AI analyzes incoming request</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-3 h-3 bg-emerald-700 rounded-full"></div>
                    <span className="text-slate-700">Instant response for simple queries</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-3 h-3 bg-slate-600 rounded-full"></div>
                    <span className="text-slate-700">Complex issues routed to specialists</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-3 h-3 bg-emerald-800 rounded-full"></div>
                    <span className="text-slate-700">Human agent provides personalized solution</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Business Benefits Section */}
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
              Tangible Business Benefits
            </motion.h2>
            <motion.p
              className="section-subtitle"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              See how Mangacx transforms customer support operations and delivers measurable ROI.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="card p-8 text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="text-3xl font-bold text-slate-900 mb-2">{stat.value}</div>
                <div className="text-slate-600 mb-4">{stat.label}</div>
                <div className="inline-flex items-center space-x-2 text-sm text-emerald-600 font-medium">
                  <span>▲ {stat.trend}</span>
                  <span className="text-slate-400">vs. traditional support</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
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
              Our Proven Process
            </motion.h2>
            <motion.p
              className="section-subtitle"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              From discovery to optimization, we work with you every step of the way to ensure success.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {[
              { step: '1', title: 'Discovery', description: 'Understand your business needs and current support challenges' },
              { step: '2', title: 'Setup', description: 'Configure systems and integrate with your existing tools' },
              { step: '3', title: 'Workflow Design', description: 'Design custom workflows optimized for your specific use cases' },
              { step: '4', title: 'Launch', description: 'Go live with comprehensive monitoring and support' },
              { step: '5', title: 'Optimization', description: 'Continuous improvement based on performance data and feedback' }
            ].map((process, index) => (
              <motion.div
                key={process.title}
                className="card p-6 text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="w-12 h-12 bg-emerald-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                  {process.step}
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{process.title}</h3>
                <p className="text-slate-600 text-sm">{process.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-r from-emerald-600 to-emerald-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-white">
              Ready to Transform Your Customer Support?
            </h2>
            <p className="text-xl text-emerald-100 leading-relaxed">
              Join hundreds of businesses that have scaled their customer service without compromising quality or breaking the bank.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-white text-emerald-600 px-8 py-4 rounded-lg font-semibold shadow-lg hover:bg-gray-100 transition-colors duration-200 text-lg"
              >
                Book Your Strategy Call
              </Link>
              <Link
                to="/services"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-emerald-600 transition-colors duration-200 text-lg"
              >
                Explore Our Services
              </Link>
            </div>

            <div className="text-emerald-200 text-sm">
              30-day satisfaction guarantee • No long-term contracts • Cancel anytime
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home