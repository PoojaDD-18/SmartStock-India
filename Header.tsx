import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Package, Phone, Mail } from 'lucide-react';

interface HeaderProps {
  language: 'en' | 'hi';
  setLanguage: (lang: 'en' | 'hi') => void;
}

const Header: React.FC<HeaderProps> = ({ language, setLanguage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const content = {
    en: {
      nav: ['Features', 'Benefits', 'Testimonials', 'Pricing', 'Contact'],
      cta: 'Start Free Trial',
      demo: 'Book Demo'
    },
    hi: {
      nav: ['विशेषताएं', 'लाभ', 'प्रशंसापत्र', 'मूल्य', 'संपर्क'],
      cta: 'मुफ्त ट्रायल शुरू करें',
      demo: 'डेमो बुक करें'
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2"
          >
            <div className="bg-gradient-to-r from-blue-800 to-green-600 p-2 rounded-lg">
              <Package className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">
              SmartStock India
            </span>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {content[language].nav.map((item, index) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                whileHover={{ y: -2 }}
                className="text-gray-600 hover:text-blue-800 transition-colors duration-200"
              >
                {item}
              </motion.a>
            ))}
          </nav>

          {/* Language Toggle & CTAs */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
              className="px-3 py-1 bg-gray-100 rounded-full text-sm font-medium text-gray-700 hover:bg-gray-200 transition-colors"
            >
              {language === 'en' ? 'हिंदी' : 'English'}
            </button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 text-blue-800 border border-blue-800 rounded-lg hover:bg-blue-50 transition-colors"
            >
              {content[language].demo}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 bg-gradient-to-r from-blue-800 to-green-600 text-white rounded-lg hover:from-blue-900 hover:to-green-700 transition-all duration-200"
            >
              {content[language].cta}
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden py-4 border-t border-gray-200"
          >
            <nav className="space-y-4">
              {content[language].nav.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block text-gray-600 hover:text-blue-800 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </nav>
            <div className="mt-4 space-y-2">
              <button
                onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
                className="w-full px-4 py-2 bg-gray-100 rounded-lg text-gray-700 hover:bg-gray-200 transition-colors"
              >
                {language === 'en' ? 'हिंदी' : 'English'}
              </button>
              <button className="w-full px-4 py-2 text-blue-800 border border-blue-800 rounded-lg hover:bg-blue-50 transition-colors">
                {content[language].demo}
              </button>
              <button className="w-full px-4 py-2 bg-gradient-to-r from-blue-800 to-green-600 text-white rounded-lg hover:from-blue-900 hover:to-green-700 transition-all duration-200">
                {content[language].cta}
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};

export default Header;