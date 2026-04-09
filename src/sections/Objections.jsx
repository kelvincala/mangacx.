import { motion } from 'framer-motion'

export default function Objections() {
  const objections = [
    {
      icon: '🤔',
      question: 'What if I already have an internal team?',
      answer: 'Perfect! We can augment your existing team during peak times, handle overflow, or take over specific channels entirely.',
      detail: 'Flexible integration with your current setup'
    },
    {
      icon: '⏰',
      question: 'What if my issues are urgent?',
      answer: 'Our 15-minute response guarantee applies to all issues. Urgent cases get immediate escalation to senior specialists.',
      detail: 'Priority handling for critical issues'
    },
    {
      icon: '📧',
      question: 'What if I prefer email over chat?',
      answer: 'We support all channels: email, chat, phone, social media, and more. You choose what works best for your customers.',
      detail: 'Omnichannel support included'
    },
    {
      icon: '🔒',
      question: 'What about data security and compliance?',
      answer: 'We follow enterprise-grade security protocols and can meet any compliance requirements your industry demands.',
      detail: 'SOC 2, GDPR, HIPAA compliant options'
    }
  ]

  return (
    <section id="objections" className="py-32 section-primary relative overflow-hidden">
      <div className="section-container relative z-10">
        <div className="section-header">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            Common Questions & Concerns
          </motion.h2>
          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            We understand you might have reservations. Here's what you need to know.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {objections.map((objection, index) => (
            <motion.div
              key={objection.question}
              className="card p-8 border border-slate-200/40"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="text-4xl mb-4">{objection.icon}</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{objection.question}</h3>
              <p className="text-slate-600 mb-6">{objection.answer}</p>
              <div className="bg-slate-50/60 border-l-4 border-accent-600/60 p-4 rounded-lg backdrop-blur-sm">
                <p className="text-sm text-slate-600 font-medium">
                  {objection.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-xl text-slate-600 mb-8">Still have questions? Let's discuss them personally.</p>
          <motion.button
            className="btn-primary text-lg font-semibold"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400 }}
            onClick={() => {
              const section = document.getElementById('offer');
              if (section) {
                section.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
          >
            Book Your Consultation
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
