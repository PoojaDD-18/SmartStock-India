import React from 'react';
import { motion } from 'framer-motion';
import { 
  Package, 
  BarChart3, 
  Bell, 
  Smartphone, 
  Shield, 
  MessageSquare,
  TrendingUp,
  Clock,
  Users
} from 'lucide-react';

interface FeaturesProps {
  language: 'en' | 'hi';
}

const Features: React.FC<FeaturesProps> = ({ language }) => {
  const content = {
    en: {
      title: "Everything You Need to Manage Your Inventory",
      subtitle: "Powerful features designed specifically for Indian retail businesses",
      features: [
        {
          icon: Package,
          title: "Smart Inventory Tracking",
          description: "Real-time stock monitoring with automatic low-stock alerts"
        },
        {
          icon: BarChart3,
          title: "Business Analytics",
          description: "Detailed reports on sales, profits, and inventory trends"
        },
        {
          icon: Bell,
          title: "Intelligent Alerts",
          description: "Get notified about stock levels, expiry dates, and reorder points"
        },
        {
          icon: Smartphone,
          title: "Mobile App",
          description: "Manage your inventory on-the-go with our user-friendly mobile app"
        },
        {
          icon: MessageSquare,
          title: "WhatsApp Integration",
          description: "Receive alerts and updates directly on WhatsApp"
        },
        {
          icon: TrendingUp,
          title: "Sales Forecasting",
          description: "Predict demand and optimize your purchasing decisions"
        },
        {
          icon: Clock,
          title: "Time Saving",
          description: "Automated processes save you 5+ hours daily"
        },
        {
          icon: Users,
          title: "Multi-User Support",
          description: "Allow staff members to access and update inventory"
        },
        {
          icon: Shield,
          title: "Data Security",
          description: "Bank-level security to protect your business data"
        }
      ]
    },
    hi: {
      title: "आपकी इन्वेंटरी प्रबंधन के लिए सब कुछ",
      subtitle: "भारतीय खुदरा व्यवसायों के लिए विशेष रूप से डिज़ाइन की गई शक्तिशाली सुविधाएं",
      features: [
        {
          icon: Package,
          title: "स्मार्ट इन्वेंटरी ट्रैकिंग",
          description: "स्वचालित लो-स्टॉक अलर्ट के साथ वास्तविक समय स्टॉक मॉनिटरिंग"
        },
        {
          icon: BarChart3,
          title: "व्यावसायिक विश्लेषण",
          description: "बिक्री, लाभ और इन्वेंटरी रुझानों पर विस्तृत रिपोर्ट"
        },
        {
          icon: Bell,
          title: "बुद्धिमान अलर्ट",
          description: "स्टॉक स्तर, समाप्ति तिथि और पुन: ऑर्डर पॉइंट्स के बारे में सूचना पाएं"
        },
        {
          icon: Smartphone,
          title: "मोबाइल ऐप",
          description: "हमारे उपयोगकर्ता-अनुकूल मोबाइल ऐप के साथ चलते-फिरते अपनी इन्वेंटरी प्रबंधित करें"
        },
        {
          icon: MessageSquare,
          title: "व्हाट्सएप एकीकरण",
          description: "व्हाट्सएप पर सीधे अलर्ट और अपडेट प्राप्त करें"
        },
        {
          icon: TrendingUp,
          title: "बिक्री पूर्वानुमान",
          description: "मांग की भविष्यवाणी करें और अपनी खरीदारी के निर्णयों को अनुकूलित करें"
        },
        {
          icon: Clock,
          title: "समय की बचत",
          description: "स्वचालित प्रक्रियाएं आपको दैनिक 5+ घंटे बचाती हैं"
        },
        {
          icon: Users,
          title: "मल्टी-यूज़र सपोर्ट",
          description: "स्टाफ सदस्यों को इन्वेंटरी एक्सेस और अपडेट करने की अनुमति दें"
        },
        {
          icon: Shield,
          title: "डेटा सुरक्षा",
          description: "आपके व्यावसायिक डेटा की सुरक्षा के लिए बैंक-स्तरीय सुरक्षा"
        }
      ]
    }
  };

  return (
    <section id="features" className="py-20 bg-gray-50">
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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {content[language].features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="bg-gradient-to-r from-blue-800 to-green-600 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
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
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-blue-800 to-green-600 text-white rounded-xl font-semibold text-lg hover:from-blue-900 hover:to-green-700 transition-all duration-200"
          >
            {language === 'en' ? 'Try All Features Free' : 'सभी सुविधाएं मुफ्त में आजमाएं'}
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;