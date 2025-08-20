import React from 'react';
import { motion } from 'framer-motion';
import { Check, Phone, MessageSquare, Crown } from 'lucide-react';

interface PricingProps {
  language: 'en' | 'hi';
}

const Pricing: React.FC<PricingProps> = ({ language }) => {
  const content = {
    en: {
      title: "Simple, Transparent Pricing",
      subtitle: "Choose the plan that fits your business needs",
      plans: [
        {
          name: "Starter",
          price: "₹299",
          period: "/month",
          description: "Perfect for small shops getting started",
          features: [
            "Up to 500 products",
            "Basic inventory tracking",
            "Low stock alerts",
            "Mobile app access",
            "WhatsApp notifications",
            "Basic reports"
          ],
          buttonText: "Start Free Trial",
          popular: false
        },
        {
          name: "Professional",
          price: "₹599",
          period: "/month",
          description: "For growing businesses with more needs",
          features: [
            "Up to 2,000 products",
            "Advanced analytics",
            "Multi-location support",
            "Barcode scanning",
            "Supplier management",
            "Advanced reports",
            "Priority support",
            "Data backup"
          ],
          buttonText: "Start Free Trial",
          popular: true
        },
        {
          name: "Enterprise",
          price: "₹1,299",
          period: "/month",
          description: "For large businesses with complex needs",
          features: [
            "Unlimited products",
            "Multi-store management",
            "Custom integrations",
            "Advanced forecasting",
            "Team collaboration",
            "Custom reports",
            "24/7 phone support",
            "Training & onboarding"
          ],
          buttonText: "Contact Sales",
          popular: false
        }
      ],
      faq: {
        title: "Common Questions",
        questions: [
          {
            question: "Is there a free trial?",
            answer: "Yes! We offer a 14-day free trial for all plans. No credit card required."
          },
          {
            question: "Can I change plans anytime?",
            answer: "Absolutely! You can upgrade or downgrade your plan at any time."
          },
          {
            question: "Do you offer support in Hindi?",
            answer: "Yes, our support team speaks Hindi and English. We're here to help!"
          },
          {
            question: "What payment methods do you accept?",
            answer: "We accept all major credit cards, debit cards, UPI, and bank transfers."
          }
        ]
      }
    },
    hi: {
      title: "सरल, पारदर्शी मूल्य निर्धारण",
      subtitle: "अपनी व्यावसायिक आवश्यकताओं के अनुकूल योजना चुनें",
      plans: [
        {
          name: "स्टार्टर",
          price: "₹299",
          period: "/महीना",
          description: "शुरुआत करने वाली छोटी दुकानों के लिए उपयुक्त",
          features: [
            "500 तक उत्पाद",
            "बेसिक इन्वेंटरी ट्रैकिंग",
            "कम स्टॉक अलर्ट",
            "मोबाइल ऐप एक्सेस",
            "व्हाट्सएप नोटिफिकेशन",
            "बेसिक रिपोर्ट्स"
          ],
          buttonText: "मुफ्त ट्रायल शुरू करें",
          popular: false
        },
        {
          name: "प्रोफेशनल",
          price: "₹599",
          period: "/महीना",
          description: "बढ़ते व्यवसायों के लिए जिनकी अधिक आवश्यकताएं हैं",
          features: [
            "2,000 तक उत्पाद",
            "उन्नत एनालिटिक्स",
            "मल्टी-लोकेशन सपोर्ट",
            "बारकोड स्कैनिंग",
            "सप्लायर प्रबंधन",
            "उन्नत रिपोर्ट्स",
            "प्राथमिकता सहायता",
            "डेटा बैकअप"
          ],
          buttonText: "मुफ्त ट्रायल शुरू करें",
          popular: true
        },
        {
          name: "एंटरप्राइज",
          price: "₹1,299",
          period: "/महीना",
          description: "जटिल आवश्यकताओं वाले बड़े व्यवसायों के लिए",
          features: [
            "असीमित उत्पाद",
            "मल्टी-स्टोर प्रबंधन",
            "कस्टम एकीकरण",
            "उन्नत पूर्वानुमान",
            "टीम सहयोग",
            "कस्टम रिपोर्ट्स",
            "24/7 फोन सहायता",
            "प्रशिक्षण और ऑनबोर्डिंग"
          ],
          buttonText: "बिक्री से संपर्क करें",
          popular: false
        }
      ],
      faq: {
        title: "सामान्य प्रश्न",
        questions: [
          {
            question: "क्या मुफ्त ट्रायल है?",
            answer: "हां! हम सभी योजनाओं के लिए 14-दिन का मुफ्त ट्रायल प्रदान करते हैं। कोई क्रेडिट कार्ड की आवश्यकता नहीं।"
          },
          {
            question: "क्या मैं कभी भी योजना बदल सकता हूं?",
            answer: "बिल्कुल! आप किसी भी समय अपनी योजना को अपग्रेड या डाउनग्रेड कर सकते हैं।"
          },
          {
            question: "क्या आप हिंदी में सहायता प्रदान करते हैं?",
            answer: "हां, हमारी सहायता टीम हिंदी और अंग्रेजी बोलती है। हम आपकी मदद के लिए यहां हैं!"
          },
          {
            question: "आप कौन से भुगतान विधियां स्वीकार करते हैं?",
            answer: "हम सभी प्रमुख क्रेडिट कार्ड, डेबिट कार्ड, UPI, और बैंक ट्रांसफर स्वीकार करते हैं।"
          }
        ]
      }
    }
  };

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {content[language].title}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {content[language].subtitle}
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {content[language].plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className={`relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 ${
                plan.popular ? 'border-2 border-blue-800 scale-105' : 'border border-gray-200'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-blue-800 to-green-600 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2">
                    <Crown className="h-4 w-4" />
                    {language === 'en' ? 'Most Popular' : 'सबसे लोकप्रिय'}
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-600 mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                  <span className="text-gray-600 ml-2">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <Check className="h-5 w-5 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full py-3 rounded-xl font-semibold transition-all duration-200 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-blue-800 to-green-600 text-white hover:from-blue-900 hover:to-green-700'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
              >
                {plan.buttonText}
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">
            {content[language].faq.title}
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {content[language].faq.questions.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-xl p-6"
              >
                <h4 className="font-semibold text-gray-900 mb-3">{item.question}</h4>
                <p className="text-gray-600">{item.answer}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-blue-800 to-green-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              {language === 'en' ? 'Need Help Choosing?' : 'चुनने में मदद चाहिए?'}
            </h3>
            <p className="text-lg mb-6 opacity-90">
              {language === 'en' 
                ? 'Our experts are here to help you find the perfect plan for your business'
                : 'हमारे विशेषज्ञ आपके व्यवसाय के लिए सही योजना खोजने में आपकी मदद करने के लिए यहां हैं'
              }
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-blue-800 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
              >
                <Phone className="h-5 w-5" />
                {language === 'en' ? 'Call Us' : 'हमें कॉल करें'}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
              >
                <MessageSquare className="h-5 w-5" />
                {language === 'en' ? 'WhatsApp Us' : 'व्हाट्सएप करें'}
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;