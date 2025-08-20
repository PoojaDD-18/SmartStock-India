import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Clock, DollarSign, Users, Shield, Zap } from 'lucide-react';

interface BenefitsProps {
  language: 'en' | 'hi';
}

const Benefits: React.FC<BenefitsProps> = ({ language }) => {
  const content = {
    en: {
      title: "Measurable Business Results",
      subtitle: "Real impact on your bottom line from day one",
      metrics: [
        {
          icon: TrendingUp,
          value: "30%",
          label: "Average Sales Increase",
          description: "Our users see significant revenue growth within 3 months"
        },
        {
          icon: Clock,
          value: "5+ Hours",
          label: "Daily Time Savings",
          description: "Automated processes free up your time for customer service"
        },
        {
          icon: DollarSign,
          value: "50%",
          label: "Reduced Inventory Waste",
          description: "Smart alerts prevent overstocking and expired products"
        },
        {
          icon: Users,
          value: "10,000+",
          label: "Happy Retailers",
          description: "Trusted by shopkeepers across India"
        },
        {
          icon: Shield,
          value: "99.9%",
          label: "System Uptime",
          description: "Reliable service you can count on"
        },
        {
          icon: Zap,
          value: "24/7",
          label: "Support Available",
          description: "Get help whenever you need it"
        }
      ],
      cta: {
        title: "Ready to Transform Your Business?",
        subtitle: "Join thousands of retailers who've already made the switch",
        buttonText: "Start Your Free Trial Now"
      }
    },
    hi: {
      title: "मापने योग्य व्यावसायिक परिणाम",
      subtitle: "पहले दिन से ही आपकी आय पर वास्तविक प्रभाव",
      metrics: [
        {
          icon: TrendingUp,
          value: "30%",
          label: "औसत बिक्री वृद्धि",
          description: "हमारे उपयोगकर्ता 3 महीने के भीतर महत्वपूर्ण राजस्व वृद्धि देखते हैं"
        },
        {
          icon: Clock,
          value: "5+ घंटे",
          label: "दैनिक समय की बचत",
          description: "स्वचालित प्रक्रियाएं ग्राहक सेवा के लिए आपका समय मुक्त करती हैं"
        },
        {
          icon: DollarSign,
          value: "50%",
          label: "इन्वेंटरी बर्बादी में कमी",
          description: "स्मार्ट अलर्ट अधिक स्टॉकिंग और समाप्त उत्पादों को रोकते हैं"
        },
        {
          icon: Users,
          value: "10,000+",
          label: "खुश खुदरा विक्रेता",
          description: "भारत भर के दुकानदारों द्वारा भरोसा"
        },
        {
          icon: Shield,
          value: "99.9%",
          label: "सिस्टम अपटाइम",
          description: "विश्वसनीय सेवा जिस पर आप भरोसा कर सकते हैं"
        },
        {
          icon: Zap,
          value: "24/7",
          label: "सहायता उपलब्ध",
          description: "जब भी आपको जरूरत हो, सहायता पाएं"
        }
      ],
      cta: {
        title: "अपने व्यवसाय को बदलने के लिए तैयार हैं?",
        subtitle: "हजारों खुदरा विक्रेताओं से जुड़ें जिन्होंने पहले ही बदलाव किया है",
        buttonText: "अभी अपना मुफ्त ट्रायल शुरू करें"
      }
    }
  };

  return (
    <section id="benefits" className="py-20 bg-white">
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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {content[language].metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="text-center p-8 bg-gradient-to-br from-blue-50 to-green-50 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="bg-gradient-to-r from-blue-800 to-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <metric.icon className="h-8 w-8 text-white" />
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">
                {metric.value}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {metric.label}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {metric.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center bg-gradient-to-r from-blue-800 to-green-600 rounded-2xl p-12 text-white"
        >
          <h3 className="text-3xl font-bold mb-4">
            {content[language].cta.title}
          </h3>
          <p className="text-xl mb-8 opacity-90">
            {content[language].cta.subtitle}
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-white text-blue-800 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all duration-200"
          >
            {content[language].cta.buttonText}
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Benefits;