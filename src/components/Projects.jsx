import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'Brand Identity Design',
    description: 'Complete brand identity system including logo, typography, and color palette for a tech startup.',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop',
  },
  {
    id: 2,
    title: 'E-commerce Platform',
    description: 'Modern e-commerce website with seamless user experience and intuitive navigation.',
    category: 'UI/UX Design',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
  },
  {
    id: 3,
    title: 'Mobile App Design',
    description: 'Fitness tracking app with clean interface and engaging user interactions.',
    category: 'UI/UX Design',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop',
  },
  {
    id: 4,
    title: 'Corporate Website',
    description: 'Professional website design for a financial services company with focus on trust and credibility.',
    category: 'Web Design',
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop',
  },
  {
    id: 5,
    title: 'Product Packaging',
    description: 'Sustainable packaging design for an organic skincare brand.',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800&h=600&fit=crop',
  },
  {
    id: 6,
    title: 'Dashboard UI',
    description: 'Analytics dashboard with data visualization and intuitive controls.',
    category: 'UI/UX Design',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
  },
]

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="projects" className="py-24 md:py-32 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 mb-4 text-sm font-medium text-blue-600 bg-blue-50 rounded-full">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Selected Projects
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            A collection of my recent work across branding, UI/UX design, and web development.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15, ease: 'easeOut' }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer"
            >
              <div className="relative overflow-hidden aspect-[4/3]">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <motion.div 
                    className="absolute bottom-4 right-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileHover={{ scale: 1.1 }}
                  >
                    <button className="p-3 bg-white rounded-full text-primary hover:bg-primary hover:text-white transition-all duration-300 shadow-lg">
                      <ExternalLink size={18} />
                    </button>
                  </motion.div>
                  <motion.div 
                    className="absolute bottom-4 left-4 text-white"
                    initial={{ opacity: 0, x: -20 }}
                  >
                    <span className="text-sm font-medium">View Project</span>
                  </motion.div>
                </div>
              </div>
              <div className="p-6">
                <span className="inline-block px-3 py-1 mb-3 text-xs font-medium text-muted bg-gray-100 rounded-full">
                  {project.category}
                </span>
                <h3 className="text-xl font-semibold text-primary mb-2 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <motion.a
            href="#"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-medium rounded-full hover:bg-secondary transition-all duration-300 hover:shadow-lg hover:shadow-primary/30"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            View All Projects
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ExternalLink size={18} />
            </motion.span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
