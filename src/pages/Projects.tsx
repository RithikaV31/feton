import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, Calendar, MapPin, X, CheckCircle2 } from 'lucide-react';

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  
  const projects = [
    {
      id: 1,
      title: 'King Abdullah Financial District (KAFD)',
      client: 'KAFD Development',
      category: 'commercial',
      systems: 'Firefighting, HVAC, Electrical',
      year: '2024',
      location: 'Riyadh',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070',
      description: 'Complete fire protection and HVAC systems for multiple towers in KAFD',
      details: 'Major infrastructure project involving comprehensive MEP systems across multiple high-rise towers in the prestigious financial district. Installation included state-of-the-art fire suppression systems, advanced HVAC solutions, and complete electrical infrastructure.',
      scope: ['15+ tower buildings', 'Complete fire protection systems', 'Central HVAC installation', 'Advanced BMS integration', 'Emergency power systems', '24/7 monitoring setup']
    },
    {
      id: 2,
      title: 'Sahara Mall',
      client: 'Retail Development Corp',
      category: 'retail',
      systems: 'Fire Alarm, Security, HVAC',
      year: '2024',
      location: 'Riyadh',
      image: 'https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?q=80&w=2070',
      description: 'Integrated fire safety and climate control systems for major shopping complex',
      details: 'Large-scale retail project featuring integrated safety and climate control systems. Complete installation of fire alarm networks, CCTV surveillance, and zoned HVAC systems to ensure optimal comfort and security for shoppers.',
      scope: ['500,000+ sqft retail space', 'Addressable fire alarm system', 'HD CCTV network (200+ cameras)', 'Zone-controlled HVAC', 'Access control systems', 'Emergency evacuation systems']
    },
    {
      id: 3,
      title: 'King Faisal Specialist Hospital',
      client: 'Ministry of Health',
      category: 'healthcare',
      systems: 'Firefighting, Medical Gas, HVAC',
      year: '2023',
      location: 'Riyadh',
      image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053',
      description: 'Advanced fire protection and medical gas systems installation'
    },
    {
      id: 4,
      title: 'NEOM Project',
      client: 'NEOM Company',
      category: 'infrastructure',
      systems: 'Full MEP Systems',
      year: '2024',
      location: 'NEOM',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2070',
      description: 'Comprehensive MEP systems for futuristic city development'
    },
    {
      id: 5,
      title: 'Saudi Aramco Facilities',
      client: 'Saudi Aramco',
      category: 'industrial',
      systems: 'Industrial Fire Suppression',
      year: '2023',
      location: 'Eastern Province',
      image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=2070',
      description: 'Industrial-grade fire suppression systems for oil and gas facilities'
    },
    {
      id: 6,
      title: 'Diriyah Gate Development',
      client: 'Diriyah Gate Development Authority',
      category: 'commercial',
      systems: 'Firefighting, Security, BMS',
      year: '2024',
      location: 'Riyadh',
      image: 'https://images.unsplash.com/photo-1590725121839-892b458a74fe?q=80&w=2070',
      description: 'Integrated building systems for cultural and commercial complex'
    },
    {
      id: 7,
      title: 'Riyadh Metro Stations',
      client: 'Royal Commission for Riyadh City',
      category: 'infrastructure',
      systems: 'Fire Alarm, HVAC, Electrical',
      year: '2023',
      location: 'Riyadh',
      image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2070',
      description: 'Fire safety and climate control for metro stations'
    },
    {
      id: 8,
      title: 'King Salman Park',
      client: 'King Salman Park Foundation',
      category: 'infrastructure',
      systems: 'Outdoor Fire Protection, Lighting',
      year: '2024',
      location: 'Riyadh',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070',
      description: 'Fire protection and electrical systems for mega park project'
    },
    {
      id: 9,
      title: 'Commercial Tower Complex',
      client: 'Private Developer',
      category: 'commercial',
      systems: 'Complete MEP',
      year: '2023',
      location: 'Jeddah',
      image: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?q=80&w=2070',
      description: 'Full mechanical, electrical, and plumbing systems installation'
    }
  ];

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'commercial', label: 'Commercial' },
    { id: 'retail', label: 'Retail' },
    { id: 'healthcare', label: 'Healthcare' },
    { id: 'industrial', label: 'Industrial' },
    { id: 'infrastructure', label: 'Infrastructure' }
  ];

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter(project => project.category === filter);

  return (
    <div className="min-h-screen pt-20">
      <section className="relative py-32 md:py-48 bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070)',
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
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Projects</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Showcasing excellence across Saudi Arabia's most prestigious developments
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setFilter(category.id)}
                className={`px-6 py-3 rounded-lg font-medium transition-all transform hover:scale-105 ${
                  filter === category.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  onClick={() => setSelectedProject(filteredProjects.findIndex(p => p.id === project.id))}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all cursor-pointer group"
                >
                  <div className="relative h-64 overflow-hidden">
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.1, rotate: 1 }}
                      transition={{ duration: 0.5 }}
                    />
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                    <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {project.year}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">{project.title}</h3>
                    <p className="text-gray-600 mb-4">{project.description}</p>
                    <motion.button
                      className="text-blue-600 font-semibold text-sm hover:underline mb-3"
                      whileHover={{ x: 5 }}
                    >
                      View full details →
                    </motion.button>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <Building2 className="h-4 w-4 text-blue-600" />
                        <span>{project.client}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <MapPin className="h-4 w-4 text-blue-600" />
                        <span>{project.location}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <Calendar className="h-4 w-4 text-blue-600" />
                        <span>{project.systems}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold mb-6">Ready to Start Your Project?</h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Let's discuss how we can bring excellence to your next development
            </p>
            <a
              href="/contact"
              className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-all transform hover:scale-105"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {selectedProject !== null && (() => {
          const project = filteredProjects[selectedProject];
          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 50 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 50 }}
                transition={{ type: "spring", duration: 0.5 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-2xl max-w-5xl max-h-[90vh] overflow-y-auto shadow-2xl"
              >
                <div className="relative h-80 overflow-hidden rounded-t-2xl">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm hover:bg-white/30 p-2 rounded-lg transition-colors"
                  >
                    <X className="h-6 w-6 text-white" />
                  </button>
                  <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                    <h2 className="text-4xl font-bold mb-2">{project.title}</h2>
                    <p className="text-xl text-white/90">{project.client}</p>
                  </div>
                </div>

                <div className="p-8">
                  <div className="grid grid-cols-3 gap-4 mb-8">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <MapPin className="h-5 w-5 text-blue-600 mb-2" />
                      <div className="text-sm text-gray-600">Location</div>
                      <div className="font-semibold text-slate-900">{project.location}</div>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <Calendar className="h-5 w-5 text-blue-600 mb-2" />
                      <div className="text-sm text-gray-600">Completed</div>
                      <div className="font-semibold text-slate-900">{project.year}</div>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <Building2 className="h-5 w-5 text-blue-600 mb-2" />
                      <div className="text-sm text-gray-600">Systems</div>
                      <div className="font-semibold text-slate-900">{project.systems}</div>
                    </div>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">Project Overview</h3>
                    <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                      {project.details || project.description}
                    </p>

                    {project.scope && (
                      <>
                        <h3 className="text-2xl font-bold text-slate-900 mb-4">Project Scope</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {project.scope.map((item, idx) => (
                            <motion.div
                              key={idx}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.3 + idx * 0.05 }}
                              whileHover={{ x: 5, scale: 1.02 }}
                              className="flex items-start space-x-3 bg-blue-50 p-4 rounded-lg hover:bg-blue-100 transition-all"
                            >
                              <CheckCircle2 className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                              <span className="text-gray-700">{item}</span>
                            </motion.div>
                          ))}
                        </div>
                      </>
                    )}
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence> 
    </div>
  );
}
