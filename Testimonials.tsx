import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

interface TestimonialsProps {
  language: 'en' | 'hi';
}

const Testimonials: React.FC<TestimonialsProps> = ({ language }) => {
  const content = {
    en: {
      title: "What Our Customers Say",
      subtitle: "Real stories from real retailers across India",
      testimonials: [
        {
          name: "Rajesh Kumar",
          business: "Kumar General Store, Delhi",
          image: "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1",
          rating: 5,
          quote: "SmartStock has transformed my store! I save 6 hours daily and my profits increased by 40%. The WhatsApp alerts are so convenient.",
          hindi: "स्मार्टस्टॉक ने मेरी दुकान को बदल दिया है! मैं दैनिक 6 घंटे बचाता हूं और मेरा लाभ 40% बढ़ गया है। व्हाट्सएप अलर्ट बहुत सुविधाजनक हैं।"
        },
        {
          name: "Priya Sharma",
          business: "Sharma Electronics, Mumbai",
          image: "https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1",
          rating: 5,
          quote: "Never thought inventory management could be this simple! The mobile app lets me check stock even when I'm not at the store.",
          hindi: "कभी नहीं सोचा था कि इन्वेंटरी प्रबंधन इतना सरल हो सकता है! मोबाइल ऐप मुझे दुकान पर नहीं होने पर भी स्टॉक चेक करने देता है।"
        },
        {
          name: "Mohammed Ali",
          business: "Ali Traders, Bangalore",
          image: "https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1",
          rating: 5,
          quote: "The automatic reorder alerts saved me from stockouts during festival season. My customers are happier and sales are up 35%.",
          hindi: "त्योहारी सीजन के दौरान स्वचालित रीऑर्डर अलर्ट ने मुझे स्टॉकआउट से बचाया। मेरे ग्राहक खुश हैं और बिक्री 35% बढ़ी है।"
        },
        {
          name: "Sunita Patel",
          business: "Patel Grocery, Ahmedabad",
          image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1",
          rating: 5,
          quote: "Best decision for my business! The Hindi interface makes it so easy to use. My husband and I both manage inventory effortlessly.",
          hindi: "मेरे व्यवसाय के लिए सबसे अच्छा निर्णय! हिंदी इंटरफेस इसे इस्तेमाल करना बहुत आसान बनाता है। मैं और मेरे पति दोनों आसानी से इन्वेंटरी प्रबंधित करते हैं।"
        },
        {
          name: "Vikram Singh",
          business: "Singh Hardware, Jaipur",
          image: "https://images.pexels.com/photos/1680172/pexels-photo-1680172.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1",
          rating: 5,
          quote: "ROI was immediate! Reduced wastage by 60% and improved cash flow. The support team is always ready to help.",
          hindi: "आरओआई तुरंत था! 60% बर्बादी कम की और नकदी प्रवाह में सुधार हुआ। सहायता टीम हमेशा मदद के लिए तैयार है।"
        },
        {
          name: "Deepak Gupta",
          business: "Gupta Medical Store, Pune",
          image: "https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1",
          rating: 5,
          quote: "Expiry tracking feature is a game-changer for my medical store. No more expired medicines and better customer trust.",
          hindi: "मेरी मेडिकल स्टोर के लिए एक्सपायरी ट्रैकिंग फीचर गेम-चेंजर है। अब कोई एक्सपायर्ड दवाएं नहीं और बेहतर ग्राहक विश्वास।"
        }
      ]
    },
    hi: {
      title: "हमारे ग्राहक क्या कहते हैं",
      subtitle: "भारत भर के वास्तविक खुदरा विक्रेताओं की सच्ची कहानियां",
      testimonials: [
        {
          name: "राजेश कुमार",
          business: "कुमार जनरल स्टोर, दिल्ली",
          image: "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1",
          rating: 5,
          quote: "स्मार्टस्टॉक ने मेरी दुकान को बदल दिया है! मैं दैनिक 6 घंटे बचाता हूं और मेरा लाभ 40% बढ़ गया है। व्हाट्सएप अलर्ट बहुत सुविधाजनक हैं।",
          hindi: "स्मार्टस्टॉक ने मेरी दुकान को बदल दिया है! मैं दैनिक 6 घंटे बचाता हूं और मेरा लाभ 40% बढ़ गया है। व्हाट्सएप अलर्ट बहुत सुविधाजनक हैं।"
        },
        {
          name: "प्रिया शर्मा",
          business: "शर्मा इलेक्ट्रॉनिक्स, मुंबई",
          image: "https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1",
          rating: 5,
          quote: "कभी नहीं सोचा था कि इन्वेंटरी प्रबंधन इतना सरल हो सकता है! मोबाइल ऐप मुझे दुकान पर नहीं होने पर भी स्टॉक चेक करने देता है।",
          hindi: "कभी नहीं सोचा था कि इन्वेंटरी प्रबंधन इतना सरल हो सकता है! मोबाइल ऐप मुझे दुकान पर नहीं होने पर भी स्टॉक चेक करने देता है।"
        },
        {
          name: "मोहम्मद अली",
          business: "अली ट्रेडर्स, बैंगलोर",
          image: "https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1",
          rating: 5,
          quote: "त्योहारी सीजन के दौरान स्वचालित रीऑर्डर अलर्ट ने मुझे स्टॉकआउट से बचाया। मेरे ग्राहक खुश हैं और बिक्री 35% बढ़ी है।",
          hindi: "त्योहारी सीजन के दौरान स्वचालित रीऑर्डर अलर्ट ने मुझे स्टॉकआउट से बचाया। मेरे ग्राहक खुश हैं और बिक्री 35% बढ़ी है।"
        },
        {
          name: "सुनीता पटेल",
          business: "पटेल ग्रॉसरी, अहमदाबाद",
          image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1",
          rating: 5,
          quote: "मेरे व्यवसाय के लिए सबसे अच्छा निर्णय! हिंदी इंटरफेस इसे इस्तेमाल करना बहुत आसान बनाता है। मैं और मेरे पति दोनों आसानी से इन्वेंटरी प्रबंधित करते हैं।",
          hindi: "मेरे व्यवसाय के लिए सबसे अच्छा निर्णय! हिंदी इंटरफेस इसे इस्तेमाल करना बहुत आसान बनाता है। मैं और मेरे पति दोनों आसानी से इन्वेंटरी प्रबंधित करते हैं।"
        },
        {
          name: "विक्रम सिंह",
          business: "सिंह हार्डवेयर, जयपुर",
          image: "https://images.pexels.com/photos/1680172/pexels-photo-1680172.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1",
          rating: 5,
          quote: "आरओआई तुरंत था! 60% बर्बादी कम की और नकदी प्रवाह में सुधार हुआ। सहायता टीम हमेशा मदद के लिए तैयार है।",
          hindi: "आरओआई तुरंत था! 60% बर्बादी कम की और नकदी प्रवाह में सुधार हुआ। सहायता टीम हमेशा मदद के लिए तैयार है।"
        },
        {
          name: "दीपक गुप्ता",
          business: "गुप्ता मेडिकल स्टोर, पुणे",
          image: "https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1",
          rating: 5,
          quote: "मेरी मेडिकल स्टोर के लिए एक्सपायरी ट्रैकिंग फीचर गेम-चेंजर है। अब कोई एक्सपायर्ड दवाएं नहीं और बेहतर ग्राहक विश्वास।",
          hindi: "मेरी मेडिकल स्टोर के लिए एक्सपायरी ट्रैकिंग फीचर गेम-चेंजर है। अब कोई एक्सपायर्ड दवाएं नहीं और बेहतर ग्राहक विश्वास।"
        }
      ]
    }
  };

  return (
    <section id="testimonials" className="py-20 bg-gray-50">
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
          {content[language].testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 relative"
            >
              <Quote className="absolute top-4 right-4 h-8 w-8 text-blue-800/20" />
              
              <div className="flex items-center mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.business}</p>
                </div>
              </div>

              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>

              <p className="text-gray-700 leading-relaxed">
                "{language === 'en' ? testimonial.quote : testimonial.hindi}"
              </p>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-gray-600 mb-8">
            {language === 'en' ? 'Trusted by retailers across India' : 'भारत भर के खुदरा विक्रेताओं द्वारा भरोसा'}
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="text-2xl font-bold text-gray-400">Delhi</div>
            <div className="text-2xl font-bold text-gray-400">Mumbai</div>
            <div className="text-2xl font-bold text-gray-400">Bangalore</div>
            <div className="text-2xl font-bold text-gray-400">Chennai</div>
            <div className="text-2xl font-bold text-gray-400">Hyderabad</div>
            <div className="text-2xl font-bold text-gray-400">Kolkata</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;