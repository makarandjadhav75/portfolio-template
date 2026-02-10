import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Palette, Code, Figma, Layers, Sparkles, Zap } from 'lucide-react'

const skills = [
  { name: 'UI/UX Design', icon: Palette, color: 'bg-blue-100 text-blue-600' },
  { name: 'Web Development', icon: Code, color: 'bg-green-100 text-green-600' },
  { name: 'Figma', icon: Figma, color: 'bg-purple-100 text-purple-600' },
  { name: 'Branding', icon: Layers, color: 'bg-orange-100 text-orange-600' },
  { name: 'Motion Design', icon: Sparkles, color: 'bg-pink-100 text-pink-600' },
  { name: 'Prototyping', icon: Zap, color: 'bg-yellow-100 text-yellow-600' },
]

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="py-24 md:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div ref={ref} className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.span 
              className="inline-block px-4 py-2 mb-4 text-sm font-medium text-blue-600 bg-blue-50 rounded-full"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, type: 'spring' }}
            >
              About Me
            </motion.span>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Passionate about creating impactful designs
            </h2>
            <p className="text-muted text-lg mb-6 leading-relaxed">
              I'm a creative designer and developer with over 5 years of experience
              crafting digital experiences that matter. I believe in the power of
              thoughtful design to solve problems and create meaningful connections.
            </p>
            <p className="text-muted text-lg mb-8 leading-relaxed">
              My approach combines strategic thinking with aesthetic sensibility,
              ensuring every project not only looks beautiful but also achieves its
              intended goals. I specialize in UI/UX design, branding, and web development.
            </p>
            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="inline-flex items-center gap-2 text-primary font-medium group"
              whileHover={{ x: 5 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              Let's work together
              <motion.span
                className="inline-block"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                →
              </motion.span>
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-xl font-semibold text-primary mb-6">
              Tools & Skills
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1, type: 'spring', stiffness: 100 }}
                  whileHover={{ scale: 1.05, y: -5, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl cursor-pointer transition-colors duration-300"
                >
                  <motion.div 
                    className={`p-2 rounded-lg ${skill.color}`}
                    whileHover={{ rotate: 10 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <skill.icon size={20} />
                  </motion.div>
                  <span className="font-medium text-primary">{skill.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
