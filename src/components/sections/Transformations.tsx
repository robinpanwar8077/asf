'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { cn } from '@/lib/utils';

const transformations = [
  { id: 1, name: "David Sterling", before: "Before", after: "After" },
  { id: 2, name: "Sarah Williams", before: "Before", after: "After" },
  { id: 3, name: "Michael Chen", before: "Before", after: "After" },
];

export default function Transformations() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="transformations" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-label"
        >
          TRANSFORMATIONS
        </motion.span>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="headline-medium mb-4"
        >
          Real Results. Real People.
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-600 max-w-2xl mx-auto mb-16 text-lg"
        >
          See how our clients committed to change and achieved incredible results. These stories showcase the power of dedication, personalised training, and continuous support.
        </motion.p>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {transformations.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
              className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-purple/5 transition-all"
            >
              <div className="flex bg-gray-50 aspect-[4/3] relative">
                {/* Before Image Placeholder */}
                <div className="w-1/2 h-full border-r border-white relative">
                  <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-gray-400 bg-gray-100 uppercase tracking-widest">
                    Before
                  </div>
                  <div className="absolute bottom-4 left-4 bg-black/50 text-white text-[10px] uppercase tracking-widest px-2 py-1 rounded font-bold backdrop-blur-md">
                    Before
                  </div>
                </div>
                {/* After Image Placeholder */}
                <div className="w-1/2 h-full relative">
                  <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-purple/40 bg-purple/5 uppercase tracking-widest">
                    After
                  </div>
                  <div className="absolute bottom-4 left-4 bg-accent text-purple text-[10px] uppercase tracking-widest px-2 py-1 rounded font-bold">
                    After
                  </div>
                </div>
              </div>
              
              <div className="p-6 text-left">
                <h3 className="text-xl font-bold text-dark">{item.name}</h3>
                <p className="text-purple/60 text-sm font-semibold uppercase tracking-wider mt-1">Total Transformation</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-16"
        >
          <button className="border-2 border-accent text-dark font-bold px-10 py-4 rounded-full hover:bg-accent transition-all">
            View More Transformations
          </button>
        </motion.div>
      </div>
    </section>
  );
}
