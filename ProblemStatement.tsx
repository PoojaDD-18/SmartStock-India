import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle, Clock, TrendingDown, TrendingUp, Package } from 'lucide-react';

interface ProblemStatementProps {
  language: 'en' | 'hi';
}

const ProblemStatement: React.FC<ProblemStatementProps> = ({ language }) => {
  const content = {
    en: {
      title: "The Daily Struggle of Traditional Inventory Management",
      before: {
        title: "Before SmartStock",
        subtitle: "Manual, Error-Prone, Time-Consuming",
        problems: [
          { icon: AlertTriangle, text: "Lost sales due to stockouts" },
          { icon: Clock, text: "Hours wasted on manual counting" },
          { icon: TrendingDown, text: "Overstocking leading to waste" },
          { icon: Package, text: "No real-time inventory visibility" }
        ]
      },
      after: {
        title: "After SmartStock",
        subtitle: "Automated, Accurate, Efficient",
        benefits: [
          { icon: CheckCircle, text: "Never miss a sale with smart alerts" },
          { icon: TrendingUp, text: "Automated tracking saves hours" },
          { icon: Package, text: "Optimal stock levels maintained" },
          { icon: CheckCircle, text: "Real-time dashboard insights" }
        ]
      }
    },
    hi: {
      title: "पारंपरिक इन्वेंटरी प्रबंधन की दैनिक संघर्ष",
      before: {
        title: "स्मार्टस्टॉक से पहले",
        subtitle: "मैन्युअल, त्रुटि-प्रवण, समय-खर्च",
        problems: [
          { icon: AlertTriangle, text: "स्टॉक न होने से बिक्री का नुकसान" },
          { icon: Clock, text: "मैन्युअल गिनती में घंटों की बर्बादी" },
          { icon: TrendingDown, text: "अधिक स्टॉक से बर्बादी" },
          { icon: Package, text: "वास्तविक समय इन्वेंटरी दृश्यता नहीं" }
        ]
      },
      after: {
        title: "स्मार्टस्टॉक के बाद",
        subtitle: "स्वचालित, सटीक, कुशल",
        benefits: [
          { icon: CheckCircle, text: "स्मार्ट अलर्ट से कभी बिक्री न चूकें" },
          { icon: TrendingUp, text: "स्वचालित ट्रैकिंग से घंटों की बचत" },
          { icon: Package, text: "इष्टतम स्टॉक स्तर बनाए रखा" },
          { icon: CheckCircle, text: "वास्तविक समय डैशबोर्ड इनसाइट" }
        ]
      }
    }
  };

  return (
    <section className="py-20 bg-white">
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
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Before Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="text-center lg:text-left">
              <h3 className="text-2xl font-bold text-red-600 mb-2">
                {content[language].before.title}
              </h3>
              <p className="text-gray-600 mb-6">
                {content[language].before.subtitle}
              </p>
            </div>

            {/* Problems List */}
            <div className="space-y-4">
              {content[language].before.problems.map((problem, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-4 p-4 bg-red-50 rounded-lg border border-red-200"
                >
                  <div className="flex-shrink-0">
                    <problem.icon className="h-6 w-6 text-red-600" />
                  </div>
                  <span className="text-gray-700">{problem.text}</span>
                </motion.div>
              ))}
            </div>

            {/* Visual Representation */}
            <div className="bg-gray-100 rounded-xl p-6 mt-8">
              <div className="text-center">
                <div className="text-4xl mb-4">😰</div>
                <div className="text-gray-600 text-sm">
                  {language === 'en' ? 'Stressed shopkeeper managing inventory manually' : 'मैन्युअल रूप से इन्वेंटरी प्रबंधित करने वाला तनावग्रस्त दुकानदार'}
                </div>
              </div>
            </div>
          </motion.div>

          {/* After Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="text-center lg:text-left">
              <h3 className="text-2xl font-bold text-green-600 mb-2">
                {content[language].after.title}
              </h3>
              <p className="text-gray-600 mb-6">
                {content[language].after.subtitle}
              </p>
            </div>

            {/* Benefits List */}
            <div className="space-y-4">
              {content[language].after.benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-4 p-4 bg-green-50 rounded-lg border border-green-200"
                >
                  <div className="flex-shrink-0">
                    <benefit.icon className="h-6 w-6 text-green-600" />
                  </div>
                  <span className="text-gray-700">{benefit.text}</span>
                </motion.div>
              ))}
            </div>

            {/* Visual Representation */}
            <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-6 mt-8">
              <div className="text-center">
                <div className="text-4xl mb-4">😊</div>
                <div className="text-gray-600 text-sm">
                  {language === 'en' ? 'Happy shopkeeper with automated inventory management' : 'स्वचालित इन्वेंटरी प्रबंधन के साथ खुश दुकानदार'}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Transformation Arrow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex justify-center mt-12"
        >
          <div className="bg-gradient-to-r from-blue-800 to-green-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg">
            {language === 'en' ? 'Transform Your Business Today' : 'आज ही अपने व्यवसाय को बदलें'}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProblemStatement;