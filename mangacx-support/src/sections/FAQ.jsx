import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import Accordion from '../components/Accordion'

export default function FAQ() {
  const faqItems = [
    {
      question: "How can I contact Mangacx support?",
      answer: "You can reach our support team 24/7 through live chat, email at support@mangacx.com, or by phone at +1 (555) 123-4567. Our team is always ready to assist you with any questions or issues."
    },
    {
      question: "Do you provide 24/7 assistance?",
      answer: "Yes, we offer round-the-clock support to ensure you never feel alone. Our dedicated team is available 24/7 via chat, email, and phone to help you with any issues or questions you may have."
    },
    {
      question: "What channels do you support?",
      answer: "We support multiple channels to meet you where you're most comfortable: live chat for immediate assistance, email for detailed inquiries, and phone support during business hours. You can also access our comprehensive knowledge base for self-service support."
    },
    {
      question: "How fast are responses?",
      answer: "We pride ourselves on quick response times. Our average response time is under 5 minutes for live chat, 2 hours for email, and immediate connection for phone support during business hours. We're committed to getting you the help you need as quickly as possible."
    },
    {
      question: "Can I request dedicated support?",
      answer: "Absolutely! We offer dedicated support plans for businesses that require personalized attention. Our dedicated support team gets to know your specific needs and history, providing faster and more tailored assistance. Contact our sales team to learn more about our dedicated support options."
    },
    {
      question: "What if I need help outside business hours?",
      answer: "Our support is available 24/7, so you'll always have access to help when you need it. During off-hours, you can still reach us via email or access our comprehensive knowledge base for immediate self-service solutions. Our live chat is also available around the clock for urgent issues."
    }
  ]

  return (
    <AnimatedSection id="faq" className="py-20 bg-premium-surface">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <motion.h2
            className="text-4xl lg:text-5xl font-bold text-premium-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.p
            className="text-xl text-premium-muted max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Find answers to common questions about our support services and how we can help you.
          </motion.p>
        </div>

        <div className="space-y-6">
          <Accordion items={faqItems} />
        </div>

        {/* Additional Support Info */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="text-2xl font-bold text-premium-text mb-4">Still Have Questions?</h3>
          <p className="text-premium-muted mb-8">
            If you can't find what you're looking for, our support team is always here to help.
          </p>
          <motion.button
            className="premium-button text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            Contact Support
          </motion.button>
        </motion.div>
      </div>
    </AnimatedSection>
  )
}