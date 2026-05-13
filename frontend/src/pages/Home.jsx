import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Smartphone, Laptop, Tablet, Watch, Headphones, Gamepad2, Camera, MessageCircle } from 'lucide-react';

const Home = () => {
  const categories = [
    { name: 'Smartphones', icon: Smartphone, count: '50+ products' },
    { name: 'Laptops', icon: Laptop, count: '30+ products' },
    { name: 'Tablets', icon: Tablet, count: '25+ products' },
    { name: 'Smartwatches', icon: Watch, count: '20+ products' },
    { name: 'Headphones', icon: Headphones, count: '40+ products' },
    { name: 'Gaming Consoles', icon: Gamepad2, count: '15+ products' },
    { name: 'Cameras', icon: Camera, count: '35+ products' }
  ];

  const features = [
    {
      title: 'AI Shopping Assistant',
      description: 'Get personalized recommendations and answers to your questions about refurbished electronics.',
      icon: MessageCircle
    },
    {
      title: 'Quality Grading',
      description: 'All products are graded A, B, or C with detailed condition reports and warranty information.',
      icon: '⭐'
    },
    {
      title: 'Best Value Deals',
      description: 'Find the best refurbished deals with transparent pricing and battery health reports.',
      icon: '💰'
    },
    {
      title: 'Secure Shopping',
      description: 'Safe and secure checkout with multiple payment options and buyer protection.',
      icon: '🔒'
    }
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-12 bg-gradient-to-r from-primary-50 to-primary-100 rounded-lg"
      >
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
          Refurbished Electronics
          <span className="block text-primary-600">Shopping Agent</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Discover amazing deals on high-quality refurbished electronics.
          Our AI assistant helps you find the perfect device within your budget.
        </p>
        <div className="space-x-4">
          <Link to="/products" className="btn btn-primary text-lg px-8 py-3">
            Shop Now
          </Link>
          <Link to="/chat" className="btn btn-secondary text-lg px-8 py-3">
            Ask AI Assistant
          </Link>
        </div>
      </motion.section>

      {/* Categories */}
      <section>
        <h2 className="text-3xl font-bold text-center mb-8">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                to={`/products?category=${category.name.toLowerCase().replace(' ', '-')}`}
                className="card hover:shadow-lg transition-shadow duration-200 text-center group"
              >
                <category.icon className="w-12 h-12 mx-auto mb-4 text-primary-600 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-lg mb-2">{category.name}</h3>
                <p className="text-gray-600 text-sm">{category.count}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Why Choose Us?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We make refurbished shopping easy, transparent, and trustworthy with AI-powered assistance.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                {typeof feature.icon === 'string' ? (
                  <span className="text-2xl">{feature.icon}</span>
                ) : (
                  <feature.icon className="w-8 h-8 text-primary-600" />
                )}
              </div>
              <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-12 bg-gray-900 text-white rounded-lg"
      >
        <h2 className="text-3xl font-bold mb-4">Ready to Find Your Perfect Device?</h2>
        <p className="text-xl mb-8 opacity-90">
          Let our AI assistant help you discover the best refurbished electronics deals.
        </p>
        <Link to="/chat" className="btn bg-white text-gray-900 hover:bg-gray-100 text-lg px-8 py-3">
          Start Chatting
        </Link>
      </motion.section>
    </div>
  );
};

export default Home;