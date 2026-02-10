import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowUpRight, Calendar } from 'lucide-react'

const blogPosts = [
  {
    id: 1,
    title: 'How to Streamline Your Design Workflow',
    description: 'Discover practical strategies to improve your design process, save time, and deliver quality work more efficiently.',
    category: 'Tutorials',
    date: 'Apr 27, 2025',
    featured: true,
    image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&h=600&fit=crop',
  },
  {
    id: 2,
    title: '5 Design Trends That Will Define 2024',
    description: 'Explore the top design trends that will influence web, UI/UX, and branding projects.',
    category: 'Insights',
    date: 'Apr 30, 2025',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop',
  },
  {
    id: 3,
    title: 'The Power of Typography in Web Design',
    description: 'Learn how typography can make or break your website and discover tips for choosing the right fonts.',
    category: 'Insights',
    date: 'May 2, 2025',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=600&fit=crop',
  },
  {
    id: 4,
    title: 'The Role of Color Psychology in Branding',
    description: 'Understand how colors evoke emotions and influence brand perception to create designs that connect.',
    category: 'Insights',
    date: 'Apr 22, 2025',
    image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800&h=600&fit=crop',
  },
  {
    id: 5,
    title: 'Mastering UI/UX Design: Key Principles',
    description: 'Essential principles every designer should know to create intuitive and engaging user experiences.',
    category: 'Tutorials',
    date: 'May 5, 2025',
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&h=600&fit=crop',
  },
  {
    id: 6,
    title: 'Balancing Creativity and Functionality',
    description: 'How to strike the perfect balance between creative expression and practical usability in design.',
    category: 'Insights',
    date: 'May 8, 2025',
    image: 'https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=800&h=600&fit=crop',
  },
]

export default function Blog() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const featuredPost = blogPosts.find(post => post.featured)
  const regularPosts = blogPosts.filter(post => !post.featured)

  return (
    <section id="blogs" className="py-24 md:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 mb-4 text-sm font-medium text-blue-600 bg-blue-50 rounded-full">
            Design Insights & Ideas
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Latest Articles
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            From design trends to creative processes, these articles offer insights to help you elevate your craft.
          </p>
        </motion.div>

        {featuredPost && (
          <motion.article
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
            whileHover={{ y: -5, boxShadow: '0 25px 50px rgba(0,0,0,0.15)' }}
            className="group mb-12 bg-gray-50 rounded-2xl overflow-hidden cursor-pointer transition-all duration-500"
          >
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative overflow-hidden aspect-[4/3] md:aspect-auto">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 text-xs font-medium text-white bg-blue-600 rounded-full">
                    Most Viewed
                  </span>
                </div>
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-4">
                  <span className="px-3 py-1 text-xs font-medium text-muted bg-white rounded-full">
                    {featuredPost.category}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-muted">
                    <Calendar size={14} />
                    {featuredPost.date}
                  </span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-primary mb-4 group-hover:text-blue-600 transition-colors">
                  {featuredPost.title}
                </h3>
                <p className="text-muted text-lg mb-6 leading-relaxed">
                  {featuredPost.description}
                </p>
                <motion.a
                  href="#"
                  className="inline-flex items-center gap-2 text-primary font-medium"
                  whileHover={{ x: 5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  Read Article
                  <motion.span
                    animate={{ x: [0, 3, 0], y: [0, -3, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <ArrowUpRight size={18} />
                  </motion.span>
                </motion.a>
              </div>
            </div>
          </motion.article>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regularPosts.slice(0, 6).map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.12, ease: 'easeOut' }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group bg-gray-50 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-500 cursor-pointer"
            >
              <div className="relative overflow-hidden aspect-[16/10]">
                <motion.img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-3 py-1 text-xs font-medium text-muted bg-white rounded-full">
                    {post.category}
                  </span>
                  <span className="text-xs text-muted">{post.date}</span>
                </div>
                <h3 className="text-lg font-semibold text-primary mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed line-clamp-2">
                  {post.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
