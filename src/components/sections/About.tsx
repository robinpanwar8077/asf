'use client';

import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { AnimatedTooltip } from "@/components/ui/AnimatedTooltip";
import { CardSpotlight } from "@/components/ui/CardSpotlight";

const checklist = [
  "Private Personal Training",
  "Group Exercise Sessions",
  "Yoga & Strength Training",
  "Cardio & Physical Conditioning",
];

const teamTooltip = [
  {
    id: 1,
    name: "ASF Team",
    designation: "Dubai's Finest Coaches",
    image: '/asfTeam.webp',
  }
];

export default function About() {
  return (
    <section id="about" className="min-h-screen flex items-center bg-white overflow-hidden py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">

          {/* Left: Global Wellness Yacht Imagery */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative h-[250px] md:h-[450px] lg:h-[650px] w-full"
          >
            <div className="w-full h-full bg-gray-100 rounded-3xl overflow-hidden shadow-2xl relative border border-gray-100">
              <img
                src='/asfTeam.webp'
                alt="ASF Wellness-First Influence"
                className="absolute inset-0 w-full h-full object-cover transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-purple/20 to-transparent" />
            </div>

            {/* Floating Badge with CardSpotlight & Tooltip */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, type: 'spring', stiffness: 200 }}
              className="absolute -bottom-8 -right-8 z-20"
            >
              <CardSpotlight className="p-0 border-none bg-transparent" radius={200}>
                <div className="bg-white p-6 rounded-2xl shadow-2xl flex items-center gap-4 border border-gray-100 hover:border-accent/50 transition-colors">
                  <div className="mr-2">
                    <AnimatedTooltip items={teamTooltip} />
                  </div>
                  <div>
                    <p className="text-xl font-bold text-black leading-none whitespace-nowrap">10+ Years Experience</p>
                  </div>
                </div>
              </CardSpotlight>
            </motion.div>
          </motion.div>

          {/* Right: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="mt-8 lg:mt-0"
          >
            <span className="section-label mb-4">ABOUT US</span>

            <div className="relative">
              <h2 className="headline-medium mb-4">
                Elevate Your <span className="relative inline-block whitespace-nowrap">
                  Well-being
                  <motion.svg
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="absolute -bottom-2 left-0 w-full h-3 text-accent"
                    viewBox="0 0 100 10"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0 5 Q 50 10 100 5"
                      fill="transparent"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </motion.svg>
                </span>.
              </h2>
            </div>

            <div className="space-y-4 text-gray-600 text-base leading-relaxed mb-6">
              <p>
                ASF Health & Fitness is a dedicated fitness and wellness team based in Dubai, specialising in helping entrepreneurs and busy professionals elevate their physical and mental well-being. With over a decade of experience, we focus on tailored fitness strategies that enhance energy, mental clarity, resilience, and overall vitality — all designed to help you perform at your peak in every area of life.
              </p>
              <p>
                At ASF, we believe that a strong body and a sharp mind are the true foundations of leadership, creativity, and personal success. By combining personalised coaching with functional training methods, we empower our clients to unlock new levels of performance, confidence, and well-being.
              </p>
            </div>

            <div className="flex flex-col gap-y-2 mb-8">
              {checklist.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ y: 15, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.15 }}
                  className="flex items-center gap-3 group"
                >
                  <div className="bg-accent/10 p-1 rounded-full group-hover:bg-accent transition-colors duration-300">
                    <CheckCircle2 className="text-accent group-hover:text-white transition-colors duration-300" size={18} />
                  </div>
                  <span className="text-dark font-medium leading-tight">{item}</span>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="#about"
              whileHover={{ scale: 1.05, backgroundColor: '#2d1552' }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-purple text-white px-10 py-4 rounded-full font-bold tracking-wide transition-all border border-transparent shadow-xl"
            >
              Read More
            </motion.a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

