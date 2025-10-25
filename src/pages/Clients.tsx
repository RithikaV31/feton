import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, Award, X, CheckCircle2, Globe } from 'lucide-react';

export default function Clients() {
  const [selectedPartner, setSelectedPartner] = useState<number | null>(null);
  const [selectedClient, setSelectedClient] = useState<number | null>(null);

  const partners = [
    { 
      name: 'Honeywell',
      category: 'Fire & Security Systems',
      description: 'Global leader in fire and security solutions, building automation, and industrial safety systems.',
      products: ['Fire Alarm Systems', 'Access Control', 'Video Surveillance', 'Building Management Systems'],
      partnership: 'Authorized distributor and system integrator since 2010',
      image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=2072'
    },
    {
      name: 'Tyco',
      category: 'Fire Protection',
      description: 'World-renowned manufacturer of fire protection and security products.',
      products: ['Fire Sprinkler Systems', 'Fire Suppression', 'Emergency Lighting', 'Fire Detection'],
      partnership: 'Certified installation partner since 2008',
      image: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?q=80&w=2069'
    },
    {
      name: 'Pelco',
      category: 'Video Security',
      description: 'Leading provider of professional video surveillance equipment and solutions.',
      products: ['IP Cameras', 'Video Management Systems', 'Analytics Software', 'Storage Solutions'],
      partnership: 'Authorized reseller and integrator since 2012',
      image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=2070'
    },
    {
      name: 'Bose',
      category: 'Audio Systems',
      description: 'Premium audio solutions for commercial and public address applications.',
      products: ['Commercial Audio Systems', 'Public Address', 'Background Music', 'Emergency Communications'],
      partnership: 'Authorized dealer since 2015',
      image: 'https://images.unsplash.com/photo-1545127398-14699f92334b?q=80&w=2070'
    },
    {
      name: 'Simplex',
      category: 'Fire Alarm',
      description: 'Leading manufacturer of fire alarm and life safety systems.',
      products: ['Fire Alarm Control Panels', 'Smoke Detectors', 'Notification Devices', 'Emergency Communication'],
      partnership: 'Certified partner since 2011',
      image: 'https://images.unsplash.com/photo-1563906267088-b029e7101114?q=80&w=2070'
    },
    {
      name: 'Notifier',
      category: 'Fire Detection',
      description: 'Advanced fire detection and notification systems for all building types.',
      products: ['Intelligent Fire Panels', 'Detectors', 'Voice Evacuation', 'Emergency Communications'],
      partnership: 'Authorized dealer since 2009',
      image: 'https://images.unsplash.com/photo-1582719471137-c3967ffb1c42?q=80&w=2070'
    },
    {
      name: 'Johnson Controls',
      category: 'Building Automation',
      description: 'Comprehensive building automation and management solutions.',
      products: ['Building Management Systems', 'HVAC Controls', 'Security Integration', 'Energy Management'],
      partnership: 'System integrator since 2013',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069'
    },
    {
      name: 'Siemens',
      category: 'Building Technologies',
      description: 'World-class building automation and fire safety technologies.',
      products: ['Fire Safety Systems', 'Building Automation', 'HVAC Controls', 'Security Systems'],
      partnership: 'Certified partner since 2010',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015'
    },
    {
      name: 'Carrier',
      category: 'HVAC Solutions',
      description: 'Leading provider of heating, air conditioning, and refrigeration solutions.',
      products: ['Chillers', 'Air Handlers', 'VRF Systems', 'Package Units'],
      partnership: 'Authorized dealer since 2012',
      image: 'https://images.unsplash.com/photo-1631545804726-47b4cd4a4bf3?q=80&w=2070'
    },
    {
      name: 'Trane',
      category: 'Climate Control',
      description: 'Premium HVAC systems and climate control solutions.',
      products: ['HVAC Systems', 'Air Conditioning', 'Building Automation', 'Energy Services'],
      partnership: 'Authorized distributor since 2014',
      image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2070'
    },
    {
      name: 'Axis Communications',
      category: 'Network Video',
      description: 'Market leader in network video and access control solutions.',
      products: ['Network Cameras', 'Video Management', 'Access Control', 'Analytics'],
      partnership: 'Certified partner since 2016',
      image: 'https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=2070'
    },
    {
      name: 'Hochiki',
      category: 'Fire Detection',
      description: 'Advanced fire detection and emergency lighting systems.',
      products: ['Fire Detectors', 'Fire Alarm Panels', 'Emergency Lighting', 'Wireless Systems'],
      partnership: 'Authorized distributor since 2015',
      image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=2020'
    }
  ];

  const clients = [
    {
      name: 'Saudi Aramco',
      sector: 'Oil & Gas',
      description: 'World\'s largest oil producer, requiring advanced industrial fire protection and safety systems.',
      projects: ['Industrial fire suppression systems', 'Process safety equipment', 'Emergency response systems'],
      duration: '15+ years partnership'
    },
    {
      name: 'NEOM',
      sector: 'Smart City Development',
      description: 'Ambitious smart city project representing the future of sustainable urban development.',
      projects: ['Integrated building systems', 'Smart fire protection', 'Advanced HVAC solutions'],
      duration: 'Ongoing major projects since 2020'
    },
    {
      name: 'Diriyah Gate Development Authority',
      sector: 'Cultural & Commercial',
      description: 'Major cultural and tourism destination development in historic Diriyah.',
      projects: ['Heritage building systems', 'Fire protection', 'Climate control solutions'],
      duration: 'Multiple projects since 2019'
    },
    {
      name: 'Royal Commission for Riyadh City',
      sector: 'Urban Development',
      description: 'Government authority overseeing Riyadh\'s major infrastructure and development projects.',
      projects: ['Metro station systems', 'Public infrastructure', 'Smart city integration'],
      duration: '10+ years of collaboration'
    },
    { name: 'King Faisal Specialist Hospital', sector: 'Healthcare' },
    { name: 'Ministry of Health', sector: 'Government' },
    { name: 'King Salman Park Foundation', sector: 'Public Projects' },
    { name: 'KAFD Development', sector: 'Financial District' },
    { name: 'Saudi Public Transport Company', sector: 'Transportation' },
    { name: 'Saudi Electricity Company', sector: 'Utilities' },
    { name: 'National Water Company', sector: 'Infrastructure' },
    { name: 'Red Sea Development Company', sector: 'Tourism & Hospitality' },
    { name: 'Qiddiya Investment Company', sector: 'Entertainment' },
    { name: 'Saudi Real Estate Company', sector: 'Real Estate' },
    { name: 'Kingdom Holding Company', sector: 'Investment' },
    { name: 'Al Rajhi Development Corporation', sector: 'Commercial Development' }
  ];

  const certifications = [
    {
      title: 'ISO 9001:2015',
      description: 'Quality Management System Certification',
      icon: Award
    },
    {
      title: 'Saudi Contractors Authority',
      description: 'Grade 1 Contractor License',
      icon: Building2
    },
    {
      title: 'Civil Defense Approval',
      description: 'Authorized Fire Systems Contractor',
      icon: Award
    },
    {
      title: 'MOMRA Certification',
      description: 'Ministry of Municipal and Rural Affairs',
      icon: Building2
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="relative py-32 md:py-40 bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1560179707-f14e90ef3623?q=80&w=2073)',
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
            <h1 className="text-5xl md:text-7xl font-bold mb-6">Our Clients & Partners</h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Trusted by industry leaders and partnered with global brands
            </p>
          </motion.div>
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
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Global Partners</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Authorized distributors and system integrators for world-leading brands
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {partners.map((partner, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                onClick={() => setSelectedPartner(index)}
                whileHover={{ y: -10, scale: 1.05 }}
                className="bg-gradient-to-br from-slate-50 to-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all cursor-pointer group border border-gray-100"
              >
                <div className="aspect-square bg-white rounded-lg flex items-center justify-center mb-4 overflow-hidden relative">
                  <motion.img
                    src={partner.image}
                    alt={partner.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.15, rotate: 2 }}
                    transition={{ duration: 0.4 }}
                  />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-transparent"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-2 text-center">{partner.name}</h3>
                <p className="text-sm text-gray-600 text-center mb-2">{partner.category}</p>
                <motion.button
                  className="text-xs text-blue-600 font-semibold text-center w-full"
                  whileHover={{ scale: 1.05 }}
                >
                  View partnership details →
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Valued Clients</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Serving Saudi Arabia's most prestigious organizations and developments
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {clients.map((client, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.03 }}
                onClick={() => setSelectedClient(index)}
                whileHover={{ y: -5, scale: 1.03 }}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all cursor-pointer group border border-gray-100"
              >
                <div className="flex items-start space-x-3">
                  <Building2 className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">{client.name}</h3>
                    <p className="text-sm text-gray-600">{client.sector}</p>
                    <motion.button
                      className="text-xs text-blue-600 font-semibold mt-1"
                      whileHover={{ x: 5 }}
                    >
                      Learn more →
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Certifications & Approvals</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Certified and approved by leading regulatory authorities
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-slate-800 p-8 rounded-xl text-center"
              >
                <motion.div
                  className="bg-blue-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 relative"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-blue-400 rounded-full"
                    animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                  />
                  <cert.icon className="h-10 w-10 text-white relative z-10" />
                </motion.div>
                <h3 className="text-xl font-bold mb-2">{cert.title}</h3>
                <p className="text-gray-300">{cert.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Join Our Growing List of Satisfied Clients</h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Experience the same quality and reliability that top organizations trust
            </p>
            <a
              href="/contact"
              className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-all transform hover:scale-105"
            >
              Become Our Partner
            </a>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {selectedPartner !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedPartner(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              transition={{ type: "spring", duration: 0.5 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 flex justify-between items-start rounded-t-2xl z-10">
                <div className="flex items-center space-x-4">
                  <div className="bg-white/20 p-3 rounded-lg">
                    <Globe className="h-8 w-8" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold">{partners[selectedPartner].name}</h2>
                    <p className="text-white/90 mt-1">{partners[selectedPartner].category}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedPartner(null)}
                  className="bg-white/20 hover:bg-white/30 p-2 rounded-lg transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="p-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">About {partners[selectedPartner].name}</h3>
                  <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                    {partners[selectedPartner].description}
                  </p>

                  <div className="bg-blue-50 p-6 rounded-xl mb-6">
                    <h4 className="font-bold text-slate-900 mb-2">Partnership Status</h4>
                    <p className="text-gray-700">{partners[selectedPartner].partnership}</p>
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 mb-4">Products & Solutions</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {partners[selectedPartner].products?.map((product, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + idx * 0.05 }}
                        whileHover={{ x: 5, scale: 1.02 }}
                        className="flex items-start space-x-3 bg-blue-50 p-4 rounded-lg hover:bg-blue-100 transition-all"
                      >
                        <CheckCircle2 className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{product}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedClient !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedClient(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              transition={{ type: "spring", duration: 0.5 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              <div className="sticky top-0 bg-gradient-to-r from-slate-700 to-slate-900 text-white p-6 flex justify-between items-start rounded-t-2xl z-10">
                <div className="flex items-center space-x-4">
                  <div className="bg-white/20 p-3 rounded-lg">
                    <Building2 className="h-8 w-8" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold">{clients[selectedClient].name}</h2>
                    <p className="text-white/90 mt-1">{clients[selectedClient].sector}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedClient(null)}
                  className="bg-white/20 hover:bg-white/30 p-2 rounded-lg transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="p-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">Client Overview</h3>
                  <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                    {clients[selectedClient].description}
                  </p>

                  <div className="bg-blue-50 p-6 rounded-xl mb-6">
                    <h4 className="font-bold text-slate-900 mb-2">Partnership Duration</h4>
                    <p className="text-gray-700">{clients[selectedClient].duration}</p>
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 mb-4">Projects Delivered</h3>
                  <div className="space-y-3">
                    {clients[selectedClient].projects?.map((project, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + idx * 0.05 }}
                        whileHover={{ x: 5, scale: 1.02 }}
                        className="flex items-start space-x-3 bg-blue-50 p-4 rounded-lg hover:bg-blue-100 transition-all"
                      >
                        <CheckCircle2 className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{project}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
