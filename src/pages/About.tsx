import { motion } from 'framer-motion';
import { Target, Eye, TrendingUp, Award, Users, Globe } from 'lucide-react';
import TextReveal from '../components/TextReveal';
import RevealOnScroll from '../components/RevealOnScroll';

export default function About() {
  const goals = [
    {
      icon: Target,
      title: 'Excellence in Service',
      description: 'Delivering top-quality engineering solutions that exceed client expectations'
    },
    {
      icon: Users,
      title: 'Professional Team',
      description: 'Building and maintaining a skilled workforce of certified professionals'
    },
    {
      icon: Globe,
      title: 'Market Leadership',
      description: 'Establishing ourselves as industry leaders in Saudi Arabia and beyond'
    },
    {
      icon: TrendingUp,
      title: 'Continuous Innovation',
      description: 'Adopting latest technologies and best practices in all our operations'
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="relative py-32 md:py-40 bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">About Us</h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Two decades of excellence in engineering and contracting solutions
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              className="perspective-1000"
            >
              <motion.img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070"
                alt="About Feton Alkalej"
                className="rounded-2xl shadow-2xl"
                whileHover={{ boxShadow: "0 25px 50px -12px rgb(0 0 0 / 0.25)" }}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <TextReveal text="Our Company" className="text-4xl font-bold text-slate-900 mb-6" />
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Founded in 2005 in Riyadh, Saudi Arabia, Feton Alkalej Company for Contracting Ltd. has established itself as a premier provider of specialized engineering solutions across the Kingdom.
                </p>
                <p>
                  We specialize in electronic, electrical, mechanical, and telecommunication systems, with particular expertise in firefighting systems, HVAC installations, security solutions, and comprehensive building management systems.
                </p>
                <p>
                  Our commitment to quality is demonstrated through our ISO 9001:2015 certification and partnerships with global industry leaders including Honeywell, Tyco, Pelco, and Bose.
                </p>
                <p>
                  Over the years, we have successfully completed major projects for prestigious clients including Saudi Aramco, NEOM, Diriyah Gate Development Authority, and numerous government institutions.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-blue-50 to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Vision</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              To be the leading contracting company in Saudi Arabia, recognized for excellence, innovation, and unwavering commitment to client satisfaction.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white p-8 rounded-2xl shadow-lg"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Eye className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">Our Vision</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                To establish ourselves as the most trusted and innovative engineering contracting firm in the Kingdom, setting new standards for quality, safety, and customer service while contributing to Saudi Arabia's Vision 2030.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white p-8 rounded-2xl shadow-lg"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Award className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">Our Mission</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                To deliver world-class engineering solutions through cutting-edge technology, skilled professionals, and an unwavering commitment to safety, quality, and client satisfaction in every project we undertake.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Goals</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Strategic objectives that drive our continuous growth and excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {goals.map((goal, index) => (
              <RevealOnScroll
                key={index}
                direction={index % 2 === 0 ? 'left' : 'right'}
                delay={index * 0.1}
              >
                <motion.div
                  whileHover={{
                    y: -10,
                    scale: 1.05,
                    rotateY: 5,
                    boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)"
                  }}
                  className="bg-gradient-to-br from-slate-50 to-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all border border-gray-100 group"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                <motion.div
                  className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <goal.icon className="h-8 w-8 text-blue-600 group-hover:text-white transition-colors" />
                </motion.div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">{goal.title}</h3>
                <p className="text-gray-600">{goal.description}</p>
              </motion.div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">Our Values</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Quality First', description: 'We never compromise on the quality of our work and deliver excellence in every project.' },
              { title: 'Safety Priority', description: 'The safety of our team and clients is paramount in all our operations and installations.' },
              { title: 'Client Satisfaction', description: 'We build long-term relationships through exceptional service and reliable support.' },
              { title: 'Innovation', description: 'We embrace new technologies and methods to provide cutting-edge solutions.' },
              { title: 'Integrity', description: 'We conduct business with honesty, transparency, and ethical practices.' },
              { title: 'Teamwork', description: 'We foster collaboration and mutual respect among our skilled professionals.' }
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-slate-800 p-6 rounded-xl hover:bg-slate-700 transition-all"
              >
                <h3 className="text-xl font-bold mb-2 text-blue-400">{value.title}</h3>
                <p className="text-gray-300">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
