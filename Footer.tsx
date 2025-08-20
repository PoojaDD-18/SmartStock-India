import React from 'react';
import { motion } from 'framer-motion';
import { 
  Package, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin,
  ArrowUp
} from 'lucide-react';

interface FooterProps {
  language: 'en' | 'hi';
}

const Footer: React.FC<FooterProps> = ({ language }) => {
  const content = {
    en: {
      company: {
        description: "SmartStock India helps small retailers transform their inventory management with intelligent automation designed for the Indian market.",
        links: [
          { name: "About Us", href: "#about" },
          { name: "Features", href: "#features" },
          { name: "Pricing", href: "#pricing" },
          { name: "Contact", href: "#contact" }
        ]
      },
      support: {
        title: "Support",
        links: [
          { name: "Help Center", href: "#help" },
          { name: "Documentation", href: "#docs" },
          { name: "Training", href: "#training" },
          { name: "System Status", href: "#status" }
        ]
      },
      legal: {
        title: "Legal",
        links: [
          { name: "Privacy Policy", href: "#privacy" },
          { name: "Terms of Service", href: "#terms" },
          { name: "Cookie Policy", href: "#cookies" },
          { name: "Refund Policy", href: "#refund" }
        ]
      },
      contact: {
        title: "Contact Info",
        items: [
          { icon: Phone, text: "+91 8000-123-456" },
          { icon: Mail, text: "support@smartstockindia.com" },
          { icon: MapPin, text: "Bangalore, Karnataka, India" }
        ]
      },
      newsletter: {
        title: "Stay Updated",
        description: "Get the latest updates and tips for your retail business",
        placeholder: "Enter your email",
        button: "Subscribe"
      },
      social: {
        title: "Follow Us",
        links: [
          { icon: Facebook, href: "#facebook" },
          { icon: Twitter, href: "#twitter" },
          { icon: Instagram, href: "#instagram" },
          { icon: Linkedin, href: "#linkedin" }
        ]
      },
      copyright: "© 2024 SmartStock India. All rights reserved.",
      backToTop: "Back to Top"
    },
    hi: {
      company: {
        description: "स्मार्टस्टॉक इंडिया छोटे खुदरा विक्रेताओं को भारतीय बाजार के लिए डिज़ाइन किए गए बुद्धिमान स्वचालन के साथ अपने इन्वेंटरी प्रबंधन को बदलने में मदद करता है।",
        links: [
          { name: "हमारे बारे में", href: "#about" },
          { name: "विशेषताएं", href: "#features" },
          { name: "मूल्य निर्धारण", href: "#pricing" },
          { name: "संपर्क", href: "#contact" }
        ]
      },
      support: {
        title: "सहायता",
        links: [
          { name: "सहायता केंद्र", href: "#help" },
          { name: "दस्तावेज़ीकरण", href: "#docs" },
          { name: "प्रशिक्षण", href: "#training" },
          { name: "सिस्टम स्थिति", href: "#status" }
        ]
      },
      legal: {
        title: "कानूनी",
        links: [
          { name: "गोपनीयता नीति", href: "#privacy" },
          { name: "सेवा की शर्तें", href: "#terms" },
          { name: "कुकी नीति", href: "#cookies" },
          { name: "रिफंड नीति", href: "#refund" }
        ]
      },
      contact: {
        title: "संपर्क जानकारी",
        items: [
          { icon: Phone, text: "+91 8000-123-456" },
          { icon: Mail, text: "support@smartstockindia.com" },
          { icon: MapPin, text: "बैंगलोर, कर्नाटक, भारत" }
        ]
      },
      newsletter: {
        title: "अपडेट रहें",
        description: "अपने खुदरा व्यवसाय के लिए नवीनतम अपडेट और टिप्स प्राप्त करें",
        placeholder: "अपना ईमेल दर्ज करें",
        button: "सब्सक्राइब करें"
      },
      social: {
        title: "हमें फॉलो करें",
        links: [
          { icon: Facebook, href: "#facebook" },
          { icon: Twitter, href: "#twitter" },
          { icon: Instagram, href: "#instagram" },
          { icon: Linkedin, href: "#linkedin" }
        ]
      },
      copyright: "© 2024 स्मार्टस्टॉक इंडिया। सभी अधिकार सुरक्षित।",
      backToTop: "शीर्ष पर वापस जाएं"
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <div className="flex items-center space-x-2 mb-4">
                <div className="bg-gradient-to-r from-blue-800 to-green-600 p-2 rounded-lg">
                  <Package className="h-6 w-6 text-white" />
                </div>
                <span className="text-xl font-bold">SmartStock India</span>
              </div>
              <p className="text-gray-300 mb-6 max-w-md">
                {content[language].company.description}
              </p>
              <div className="flex space-x-4">
                {content[language].social.links.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    whileHover={{ scale: 1.1 }}
                    className="bg-gray-800 p-2 rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    <social.icon className="h-5 w-5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold mb-4">{content[language].support.title}</h4>
            <ul className="space-y-2">
              {content[language].support.links.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold mb-4">{content[language].contact.title}</h4>
            <ul className="space-y-3">
              {content[language].contact.items.map((item, index) => (
                <li key={index} className="flex items-center space-x-3">
                  <item.icon className="h-5 w-5 text-blue-400" />
                  <span className="text-gray-300">{item.text}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-gray-800"
        >
          <div className="max-w-md">
            <h4 className="font-semibold mb-2">{content[language].newsletter.title}</h4>
            <p className="text-gray-300 mb-4">{content[language].newsletter.description}</p>
            <div className="flex">
              <input
                type="email"
                placeholder={content[language].newsletter.placeholder}
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:border-blue-500"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2 bg-gradient-to-r from-blue-800 to-green-600 rounded-r-lg hover:from-blue-900 hover:to-green-700 transition-all duration-200"
              >
                {content[language].newsletter.button}
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-gray-300 mb-4 md:mb-0">
            {content[language].copyright}
          </p>
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
          >
            <ArrowUp className="h-4 w-4" />
            <span>{content[language].backToTop}</span>
          </motion.button>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;