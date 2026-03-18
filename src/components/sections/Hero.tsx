'use client';

import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { useRef } from 'react';
import { Spotlight } from '@/components/ui/Spotlight';
// import { FlipWords } from '@/components/ui/flip-words';
import { Button } from '@/components/ui/moving-border';
import Spline from '@splinetool/react-spline';
import { Application } from '@splinetool/runtime';
import { TextGenerateEffect } from '@/components/ui/TextGenerateEffect';

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });

  // Mapping scroll progress to image transforms (from spec: Y offset 0 to -60px, rotateY 0 to 30deg)
  const imgYOffset = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const imgRotateY = useTransform(scrollYProgress, [0, 1], [0, 30]);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen sm:min-h-svh pt-24 md:pt-32 lg:pt-20 overflow-hidden flex items-center bg-white"
    >
      {/* Background Design */}
      <Spotlight className="absolute inset-0 z-0 -top-40 left-0 md:left-20 md:-top-20" fill="purple" />
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-purple-300/30 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute top-10 left-20 w-[200px] h-[200px] bg-violet-200/40 rounded-full blur-2xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 flex-grow grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8 items-center mt-4 md:mt-12 lg:mt-0">

        {/* Left Side: Text Content */}
        <div className="relative z-20 w-full flex flex-col justify-center">

          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-accent font-black tracking-[0.4em] uppercase text-[11px] md:text-sm mb-4 md:mb-8"
          >
            IT&apos;S WHO WE ARE.
          </motion.p>

          {/* Headline 1 & 2 */}
          <div className="flex flex-col mt-1 md:mt-4 mb-1 md:mb-2">
            <TextGenerateEffect
              words="FITNESS."
              className="text-4xl sm:text-5xl md:text-7xl xl:text-8xl font-black text-accent uppercase leading-none tracking-tight"
            />
            <TextGenerateEffect
              words="ISN'T A GOAL."
              className="text-4xl sm:text-5xl md:text-7xl xl:text-8xl font-black text-zinc-900 uppercase leading-none tracking-tight"
            />
          </div>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-xs md:text-lg text-gray-600 max-w-md mt-2 md:mt-6 mb-1 md:mb-4 font-medium leading-tight md:leading-relaxed"
          >
            Let ASF be your partner on the journey to better health and greater success.
          </motion.p>

          {/* Body Copy */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-[10px] md:text-base text-gray-500 max-w-md mb-4 md:mb-8 leading-tight md:leading-relaxed"
          >
            ASF Health & Fitness helps entrepreneurs build bodies and lives that sustain success.
          </motion.p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3 mt-2">
            <motion.a
              href="#about"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <Button
                borderRadius="1.75rem"
                className="bg-purple text-white font-bold text-xs md:text-base border-transparent"
                containerClassName="h-12 md:h-14 w-32 md:w-40 hover:scale-105 active:scale-95 transition-transform shadow-xl shadow-purple/20"
              >
                Read More
              </Button>
            </motion.a>

            <motion.a
              href="#contact"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <Button
                borderRadius="1.75rem"
                className="bg-transparent text-purple border-purple font-bold text-xs md:text-base"
                containerClassName="h-12 md:h-14 w-32 md:w-40 hover:bg-purple/5 transition-colors"
              >
                Contact Us
              </Button>
            </motion.a>
          </div>

        </div>

        {/* Right Side: 3D Fitness Placeholder */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="relative w-full h-[25vh] md:h-[50vh] lg:h-[80vh] mt-4 lg:mt-0 flex items-center justify-center pointer-events-auto px-4 perspective-[1000px]"
        >
          <motion.div
            animate={{
              rotateZ: [-2, 2, -2],
              y: [0, -5, 0]
            }}
            transition={{
              repeat: Infinity,
              duration: 5,
              ease: "easeInOut"
            }}
            className="w-full h-full flex items-center justify-center"
          >
            <motion.img
              src="/fitness-3d.png"
              alt="ASF Fitness High Performance"
              style={{ y: imgYOffset, rotateY: imgRotateY }}
              className="object-contain w-full h-auto max-h-full max-w-[200px] md:max-w-sm lg:max-w-lg drop-shadow-[0_20px_40px_rgba(61,29,107,0.15)] mix-blend-multiply rounded-[3rem]"
            />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
