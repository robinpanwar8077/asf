'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const testimonials = [
  { id: 1, name: "Alex Johnson", video: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
  { id: 2, name: "Sarah Miller", video: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
  { id: 3, name: "James Wilson", video: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
];

export default function Testimonials() {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="testimonials" className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-label"
        >
          TESTIMONIALS
        </motion.span>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="headline-medium mb-4"
        >
          Hear Directly from Our Clients
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-600 max-w-2xl mx-auto mb-16 text-lg"
        >
          Explore inspiring body transformation journeys from real clients who committed to change and achieved incredible results.
        </motion.p>

        <div ref={ref}>
          {/* Desktop Grid */}
          <div className="hidden md:grid grid-cols-3 gap-8">
            {testimonials.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.12 }}
                onClick={() => setSelectedVideo(item.video)}
                className="group cursor-pointer"
              >
                <div className="relative aspect-video bg-gray-200 rounded-3xl overflow-hidden mb-4 shadow-lg group-hover:shadow-2xl transition-all border border-white/50">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                  
                  {/* Pulsing Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative">
                      <motion.div
                        animate={{ scale: [1, 1.3, 1] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="absolute inset-0 bg-white/30 rounded-full blur-md"
                      />
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-purple shadow-xl relative z-10">
                        <Play fill="currentColor" className="ml-1" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-gray-400">
                    Video Thumbnail Placeholder
                  </div>
                </div>
                <h3 className="text-xl font-bold text-dark">{item.name}</h3>
              </motion.div>
            ))}
          </div>

          {/* Mobile Swiper */}
          <div className="md:hidden">
            <Swiper
              modules={[Pagination]}
              spaceBetween={20}
              slidesPerView={1.15}
              centeredSlides={true}
              pagination={{ clickable: true }}
              className="pb-12"
            >
              {testimonials.map((item) => (
                <SwiperSlide key={item.id}>
                  <div className="group cursor-pointer" onClick={() => setSelectedVideo(item.video)}>
                    <div className="relative aspect-video bg-gray-200 rounded-2xl overflow-hidden mb-4 shadow-lg border border-white/50">
                      <div className="absolute inset-0 bg-black/20" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-purple shadow-xl">
                          <Play fill="currentColor" size={20} className="ml-1" />
                        </div>
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-gray-400">
                        Video Thumbnail Placeholder
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-dark">{item.name}</h3>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-12"
        >
          <button className="border-2 border-purple text-purple font-bold px-10 py-4 rounded-full hover:bg-purple hover:text-white transition-all">
            View More Testimonials
          </button>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 backdrop-blur-xl"
          >
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute top-8 right-8 text-white hover:text-accent transition-colors p-2"
            >
              <X size={40} />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-5xl aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl relative"
            >
              <iframe
                src={selectedVideo}
                className="w-full h-full"
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
