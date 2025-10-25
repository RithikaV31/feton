import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Flame,
  Shield,
  Wind,
  Zap,
  Camera,
  Wifi,
  ThermometerSun,
  Droplets,
  X,
  CheckCircle2,
} from "lucide-react";

export default function Services() {
  const [selectedService, setSelectedService] = useState<number | null>(null);

  const services = [
    {
      icon: Flame,
      title: "Firefighting Systems",
      description:
        "Complete fire protection solutions for commercial and industrial facilities",
      features: [
        "Fire Sprinkler Systems",
        "Fire Hydrant Systems",
        "Fire Pumps Installation",
        "FM-200 Gas Suppression",
        "Foam Fire Suppression",
        "Kitchen Hood Systems",
      ],
      color: "from-blue-500 to-blue-700",
    },
    {
      icon: Shield,
      title: "Fire Alarm Systems",
      description:
        "Advanced fire detection and alarm systems for early warning and safety",
      features: [
        "Addressable Fire Alarm Panels",
        "Smoke and Heat Detectors",
        "Manual Call Points",
        "Fire Alarm Sounders",
        "Voice Evacuation Systems",
        "24/7 Monitoring Integration",
      ],
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Camera,
      title: "Security & Access Control",
      description:
        "Comprehensive security solutions for complete facility protection",
      features: [
        "CCTV Surveillance Systems",
        "Access Control Systems",
        "Intrusion Detection",
        "Biometric Systems",
        "Video Analytics",
        "Integrated Security Management",
      ],
      color: "from-slate-600 to-slate-800",
    },
    {
      icon: Wind,
      title: "HVAC Systems",
      description:
        "Complete heating, ventilation, and air conditioning solutions",
      features: [
        "Central AC Systems",
        "Chiller Plants",
        "VRF Systems",
        "Ducting & Ventilation",
        "BMS Integration",
        "Energy Management",
      ],
      color: "from-sky-500 to-blue-600",
    },
    {
      icon: Zap,
      title: "Electrical Systems",
      description:
        "Professional electrical installations and maintenance services",
      features: [
        "Power Distribution Systems",
        "LV/MV Switchgear",
        "Emergency Power Systems",
        "Lighting Systems",
        "Cable Management",
        "Electrical Testing",
      ],
      color: "from-sky-500 to-blue-600",
    },
    {
      icon: Wifi,
      title: "Building Management Systems",
      description: "Intelligent building automation and control solutions",
      features: [
        "Automated Control Systems",
        "Energy Monitoring",
        "SCADA Systems",
        "IoT Integration",
        "Remote Management",
        "Data Analytics",
      ],
      color: "from-green-500 to-emerald-600",
    },
    {
      icon: ThermometerSun,
      title: "Mechanical Systems",
      description: "Comprehensive mechanical engineering solutions",
      features: [
        "Plumbing Systems",
        "Drainage Systems",
        "Piping Installation",
        "Pump Systems",
        "Pressure Systems",
        "Maintenance Services",
      ],
      color: "from-blue-500 to-cyan-600",
    },
    {
      icon: Droplets,
      title: "Specialized Systems",
      description: "Advanced specialized systems for critical applications",
      features: [
        "Clean Agent Systems",
        "Water Mist Systems",
        "Deluge Systems",
        "Pre-Action Systems",
        "Industrial Suppression",
        "Marine Systems",
      ],
      color: "from-blue-500 to-indigo-600",
    },
  ];

  return (
    <div className="min-h-screen pt-20 relative overflow-hidden">
      {/* Animated gradient background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 opacity-90"
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{ backgroundSize: "200% 200%" }}
      />

      {/* Header Section */}
      <section className="relative py-32 text-white text-center z-10">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold mb-6"
        >
          Our Services
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-xl text-gray-300 max-w-3xl mx-auto"
        >
          Comprehensive engineering solutions tailored to your needs
        </motion.p>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onClick={() => setSelectedService(index)}
                whileHover={{
                  rotateX: 6,
                  rotateY: -6,
                  scale: 1.03,
                  boxShadow:
                    "0px 20px 60px rgba(0, 0, 0, 0.25), 0px 10px 20px rgba(0, 0, 0, 0.1)",
                }}
                className="bg-white rounded-2xl shadow-2xl cursor-pointer transform-gpu transition-transform duration-300 hover:shadow-3xl"
              >
                <div
                  className={`bg-gradient-to-r ${service.color} p-6 text-white`}
                >
                  <div className="flex items-center space-x-4">
                    <div className="bg-white/20 backdrop-blur-sm p-3 rounded-lg">
                      <service.icon className="h-8 w-8" />
                    </div>
                    <h3 className="text-2xl font-bold">{service.title}</h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-700 mb-4">{service.description}</p>
                  <p className="text-blue-600 font-semibold text-sm mb-4">
                    Click to view full details →
                  </p>
                  <ul className="space-y-3">
                    {service.features.slice(0, 3).map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-center space-x-3 text-gray-600"
                      >
                        <div
                          className={`bg-gradient-to-r ${service.color} rounded-full p-1`}
                        >
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal for service details */}
      <AnimatePresence>
        {selectedService !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              transition={{ type: "spring", duration: 0.6 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              <div
                className={`sticky top-0 bg-gradient-to-r ${services[selectedService].color} text-white p-6 flex justify-between items-start rounded-t-2xl`}
              >
                <div className="flex items-center space-x-4">
                  <div className="bg-white/20 p-3 rounded-lg">
                    {(() => {
                      const Icon = services[selectedService].icon;
                      return <Icon className="h-8 w-8" />;
                    })()}
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold">
                      {services[selectedService].title}
                    </h2>
                    <p className="text-white/90 mt-1">
                      {services[selectedService].description}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedService(null)}
                  className="bg-white/20 hover:bg-white/30 p-2 rounded-lg transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-4">
                  Key Features
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  {services[selectedService].features.map((feature, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{
                        scale: 1.05,
                        rotateX: 2,
                        rotateY: -2,
                      }}
                      transition={{ duration: 0.2 }}
                      className="flex items-start space-x-3 bg-blue-50 p-4 rounded-lg hover:bg-blue-100 transition-all"
                    >
                      <CheckCircle2 className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Why choose section */}
      <section className="py-20 bg-slate-900 text-white relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">Why Choose Our Services?</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Industry-leading solutions backed by expertise and innovation
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Certified Excellence",
                description:
                  "ISO 9001:2015 certified processes ensuring the highest quality standards.",
              },
              {
                title: "Global Partnerships",
                description:
                  "Authorized partners with industry leaders like Honeywell, Tyco, and Bose.",
              },
              {
                title: "Expert Team",
                description:
                  "Skilled professionals with decades of combined experience.",
              },
              {
                title: "Turnkey Solutions",
                description:
                  "End-to-end services from design to maintenance.",
              },
              {
                title: "Cutting-edge Technology",
                description:
                  "Modern tools and automation systems for optimal efficiency.",
              },
              {
                title: "24/7 Support",
                description:
                  "Round-the-clock technical and emergency response.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{
                  rotateY: 6,
                  rotateX: -4,
                  scale: 1.05,
                  boxShadow:
                    "0px 20px 40px rgba(0,0,0,0.3), 0px 10px 10px rgba(0,0,0,0.1)",
                }}
                transition={{ type: "spring", stiffness: 200 }}
                className="bg-slate-800 p-6 rounded-xl"
              >
                <h3 className="text-xl font-bold mb-3 text-blue-400">
                  {item.title}
                </h3>
                <p className="text-gray-300">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
