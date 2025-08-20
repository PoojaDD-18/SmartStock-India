import React from 'react';
import { motion } from 'framer-motion';
import { Play, ArrowRight, Package, TrendingUp, Clock } from 'lucide-react';

interface HeroProps {
  language: 'en' | 'hi';
}

const Hero: React.FC<HeroProps> = ({ language }) => {
  const content = {
    en: {
      headline: "Transform Your Shop's Inventory Management",
      subheadline: "From Manual Chaos to Digital Success",
      description: "SmartStock India helps small retailers track inventory, manage orders, and grow their business with intelligent automation designed for the Indian market.",
      watchDemo: "Watch Demo",
      startTrial: "Start Free Trial",
      trustedBy: "Trusted by 10,000+ retailers across India",
      stats: [
        { icon: Package, value: "50%", label: "Inventory Waste Reduced" },
        { icon: TrendingUp, value: "30%", label: "Sales Increase" },
        { icon: Clock, value: "5 hrs", label: "Time Saved Daily" }
      ]
    },
    hi: {
      headline: "अपनी दुकान के इन्वेंटरी प्रबंधन को बदलें",
      subheadline: "मैन्युअल अराजकता से डिजिटल सफलता तक",
      description: "स्मार्टस्टॉक इंडिया छोटे खुदरा विक्रेताओं को इन्वेंटरी ट्रैक करने, ऑर्डर प्रबंधित करने और भारतीय बाजार के लिए डिज़ाइन किए गए बुद्धिमान स्वचालन के साथ अपने व्यवसाय को बढ़ाने में मदद करता है।",
      watchDemo: "डेमो देखें",
      startTrial: "मुफ्त ट्रायल शुरू करें",
      trustedBy: "भारत भर के 10,000+ खुदरा विक्रेताओं द्वारा भरोसा",
      stats: [
        { icon: Package, value: "50%", label: "इन्वेंटरी बर्बादी कम" },
        { icon: TrendingUp, value: "30%", label: "बिक्री वृद्धि" },
        { icon: Clock, value: "5 घंटे", label: "दैनिक समय बचत" }
      ]
    }
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight"
              >
                {content[language].headline}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-xl md:text-2xl text-orange-600 font-semibold"
              >
                {content[language].subheadline}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-lg text-gray-600 max-w-lg"
              >
                {content[language].description}
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-blue-800 to-green-600 text-white rounded-xl font-semibold text-lg hover:from-blue-900 hover:to-green-700 transition-all duration-200 flex items-center justify-center gap-2"
              >
                {content[language].startTrial}
                <ArrowRight className="h-5 w-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border-2 border-blue-800 text-blue-800 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <Play className="h-5 w-5" />
                {content[language].watchDemo}
              </motion.button>
            </motion.div>

            {/* Trust Indicator */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-gray-500 text-sm"
            >
              {content[language].trustedBy}
            </motion.p>
          </motion.div>

          {/* Right Column - Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative"
          >
            {/* Mock App Screenshot */}
            <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden">
              <div className="bg-gradient-to-r from-blue-800 to-green-600 p-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">Dashboard</h3>
                  <div className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">
                    Live
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-blue-800">₹1,25,000</div>
                    <div className="text-sm text-gray-600">Monthly Sales</div>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-green-800">245</div>
                    <div className="text-sm text-gray-600">Items in Stock</div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Rice (5kg)</span>
                    <span className="text-sm font-medium">Low Stock</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Wheat Flour (10kg)</span>
                    <span className="text-sm font-medium text-green-600">In Stock</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {content[language].stats.map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="text-center p-6 bg-white rounded-xl shadow-lg"
            >
              <div className="bg-gradient-to-r from-blue-800 to-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon className="h-8 w-8 text-white" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;