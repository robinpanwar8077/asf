'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const testimonials = [
  {
    id: 1,
    name: "Client Result",
    video: "/testimonial1.mp4#t=0.8",
  },
  {
    id: 2,
    name: "Client Result",
    video: "/testimonial2.mp4#t=0.5",
  },
  {
    id: 3,
    name: "Client Result",
    video: "/testimonial3.mp4#t=0.1",
  },
  {
    id: 4,
    name: "Client Result",
    video: "/testimonial4.mp4#t=0.1",
  },
];

function ReelPlayer({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Seek to a specific time to ensure a thumbnail is visible
    const handleLoadedData = () => {
      if (video.currentTime === 0) {
        video.currentTime = 0.1;
      }
    };

    video.addEventListener('loadeddata', handleLoadedData);

    return () => {
      video.removeEventListener('loadeddata', handleLoadedData);
    };
  }, []);

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => { });
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative aspect-[9/16] bg-zinc-900 rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white/50 group transition-transform duration-500 hover:scale-[1.02]"
    >
      <video
        ref={videoRef}
        src={src}
        controls
        playsInline
        muted
        loop
        preload="metadata"
        className="w-full h-full object-cover"
      />
      {/* Overlay for hover effects, positioned so it doesn't block controls */}
      <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/40 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  );
}

export default function Testimonials() {
  const { ref } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="testimonials" className="relative min-h-screen flex items-center bg-white overflow-hidden py-28 px-4">
      <div className="max-w-7xl mx-auto w-full z-10 text-center relative">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-label mb-8 block transition-all"
        >
          TESTIMONIALS
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-bold text-dark mb-12 leading-tight"
        >
          Hear Directly from Our Clients
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-600 max-w-4xl mx-auto mb-24 text-xl lg:text-2xl leading-relaxed"
        >
          Explore inspiring body transformation journeys from real clients who committed to change and achieved incredible results.
        </motion.p>

        <div ref={ref}>
          {/* Desktop Grid */}
          <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 max-w-7xl mx-auto px-4">
            {testimonials.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.12 }}
                className="flex flex-col items-center"
              >
                <ReelPlayer src={item.video} />
                <h3 className="text-xl font-bold text-dark mt-6">{item.name}</h3>
                <p className="text-purple/60 text-sm font-semibold uppercase tracking-wider mt-1">Total Transformation</p>
              </motion.div>
            ))}
          </div>

          {/* Mobile Swiper */}
          <div className="md:hidden">
            <Swiper
              modules={[Pagination]}
              spaceBetween={20}
              slidesPerView={1.2}
              centeredSlides={true}
              pagination={{ clickable: true }}
              className="pb-12"
            >
              {testimonials.map((item) => (
                <SwiperSlide key={item.id}>
                  <div className="flex flex-col items-center px-4">
                    <ReelPlayer src={item.video} />
                    <h3 className="text-lg font-bold text-dark mt-4">{item.name}</h3>
                    <p className="text-purple/60 text-[10px] font-semibold uppercase tracking-wider mt-0.5">Total Transformation</p>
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
          className="mt-16 relative z-10"
        >
          <button className="bg-accent text-dark font-bold px-10 py-4 rounded-full hover:scale-105 transition-all shadow-xl">
            View More Testimonials
          </button>
        </motion.div>
      </div>
    </section>
  );
}