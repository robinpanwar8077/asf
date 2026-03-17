'use client';

import { motion } from 'framer-motion';
import { DirectionAwareHover } from '@/components/ui/direction-aware-hover';
import { AnimatedTooltip } from '@/components/ui/AnimatedTooltip';

const blogs = [
  {
    id: 1,
    title: "ASF's 30-Minute Formula for Busy Professionals",
    date: "August 7, 2025",
    readTime: "4 min read",
    excerpt: "Discover how to maximize your workout efficiency when you're short on time. Our 30-minute high-intensity protocol is designed to deliver maximum results in minimum time.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Stop Chasing Diets, Eat More, Burn More",
    date: "August 7, 2025",
    readTime: "6 min read",
    excerpt: "The truth about metabolism and why restrictive dieting is holding you back. Learn how to fuel your body correctly to optimize fat loss and muscle gain.",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "What 90 Days with ASF Can Do",
    date: "April 21, 2025",
    readTime: "5 min read",
    excerpt: "Real transformations and the science behind our 90-day protocol. We break down the physiological shifts that occur when you commit to our elite transformation program.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "8 Signs You Need a Personal Trainer",
    date: "April 21, 2025",
    readTime: "3 min read",
    excerpt: "If you're hitting a plateau, it might be time for expert guidance. Discover the psychological and physical signals that indicate you're ready for professional coaching.",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 5,
    title: "Why Most Workout Plans Fail & How ASF Fixes It",
    date: "April 16, 2025",
    readTime: "7 min read",
    excerpt: "Understanding the psychological and physiological reasons for plan failure. We explore our unique 'Discipline First' methodology that ensures long-term consistency.",
    image: "https://images.unsplash.com/photo-1594882645126-14020914d58d?q=80&w=1000&auto=format&fit=crop"
  }
];

export default function Blogs() {
  return (
    <section id="blog" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-label mb-2 block"
        >
          LATEST INSIGHTS
        </motion.span>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="headline-medium mb-16"
        >
          Recent Blogs
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {blogs.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              className="text-left group cursor-pointer bg-white rounded-[32px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-purple/5 transition-all p-2"
            >
              <div className="relative aspect-[16/10] bg-gray-100 rounded-[28px] overflow-hidden mb-6">
                <DirectionAwareHover 
                  imageUrl={post.image}
                  className="w-full h-full"
                  imageClassName="group-hover:scale-110 transition-transform duration-500"
                >
                  <p className="font-bold text-xl">{post.title}</p>
                  <p className="font-normal text-sm">{post.date}</p>
                </DirectionAwareHover>
                
                {/* Tooltip Overlay */}
                <div className="absolute top-4 right-4 z-50">
                   <AnimatedTooltip items={[{
                     id: post.id,
                     name: post.date,
                     designation: post.readTime,
                     image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=100&auto=format&fit=crop"
                   }]} />
                </div>
              </div>
              
              <div className="px-4 pb-6">
                <p className="text-gray-400 text-xs font-semibold uppercase tracking-widest mb-3">
                  {post.date}
                </p>
                
                <h3 className="text-xl font-bold text-dark group-hover:text-purple transition-colors mb-4 line-clamp-2">
                  {post.title}
                </h3>
                
                <p className="text-gray-500 mb-6 text-sm line-clamp-2 leading-relaxed">
                  {post.excerpt}
                </p>
                
                <span className="text-purple font-black uppercase tracking-tighter text-sm flex items-center gap-2 group-hover:gap-4 transition-all">
                  Read Full Story <span className="text-xl">→</span>
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-20"
        >
          <button className="border-2 border-accent text-dark font-black px-12 py-5 rounded-full hover:bg-accent transition-all uppercase tracking-widest text-sm shadow-xl shadow-accent/5">
            Show More
          </button>
        </motion.div>
      </div>
    </section>
  );
}
