'use client';

import { motion } from 'framer-motion';
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import { HeroHighlight, Highlight } from "@/components/ui/HeroHighlight";

const bioParagraphs = [
  "In a city where ambition never sleeps, Akshay Sahu arrived in Dubai with a single mission: to help driven professionals and entrepreneurs build not just bodies but bodies and lives that can sustain success.",
  "As a high-performance coach and the founder of ASF Health and Fitness Success, Akshay is known for helping clients achieve total transformation. Years ago, like many of his clients today, he was juggling the chaos of business stress and an unpredictable schedule with what was always important but kept urgent. That changed when burnout crept in.",
  "Determined to take control, Akshay immersed himself in the science of human performance, studying fitness, nutrition, mindset, and recovery, not just from books but from real-life experimentation and coaching. What started as self-improvement quickly evolved into a calling.",
  "That calling became ASF.",
  "ASF isn't just a personal training company. It's a lifestyle performance brand built on the belief that health is the foundation of sustained greatness in business, leadership, and in life. Today, ASF empowers hundreds of busy professionals across Dubai to reclaim their energy, build resilient bodies, and become the strongest version of themselves without spending hours in the gym or giving up their lifestyle.",
  "Through science-based coaching, data-driven training, and behaviour change techniques, Akshay and the ASF team have created a new standard for elite health transformation in the Middle East.",
];

export default function Founder() {
  return (
    <section id="founder" className="h-screen flex items-center bg-[#F8F8F8] overflow-hidden py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center w-full">

          {/* Left Side: Photo */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="hidden lg:block"
          >
            <CardContainer className="inter-var">
              <CardBody className="bg-white relative group/card dark:hover:shadow-2xl dark:hover:shadow-purple/20 border-black/[0.1] w-full h-[450px] lg:h-[550px] xl:h-[600px] rounded-3xl p-2 border">
                <CardItem translateZ="100" className="w-full h-full">
                  <img
                    src="/AKshay.jpg"
                    className="h-full w-full object-cover rounded-2xl group-hover/card:shadow-xl transition-all duration-500"
                    alt="Akshay Sahu — Founder, ASF Health and Fitness"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent rounded-2xl" />
                </CardItem>
              </CardBody>
            </CardContainer>
          </motion.div>

          {/* Right Side: Founder Text */}
          <motion.div className="flex flex-col justify-center max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-4"
            >
              <span className="text-[10px] font-bold text-purple tracking-[0.2em] uppercase opacity-70 mb-1 block">THE FOUNDER</span>
              <h2 className="text-2xl lg:text-3xl font-bold text-dark leading-tight">
                Meet Akshay Sahu
              </h2>
            </motion.div>

            <div className="space-y-2 text-gray-600 text-[11px] lg:text-[13px] leading-relaxed mb-6">
              {bioParagraphs.map((para, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08 * i, duration: 0.6 }}
                >
                  {para}
                </motion.p>
              ))}
            </div>

            {/* Quote */}
            <motion.div
              initial={{ opacity: 0, scale: 1.0 }}
              whileInView={{ opacity: 1, scale: 1.02 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mb-6"
            >
              <div className="p-3 bg-purple/5 border-l-2 border-purple rounded-r-lg">
                <p className="text-sm lg:text-base font-semibold text-purple italic leading-snug">
                  &quot;When you train the body, you train the mind. And when you align both, you&apos;re unstoppable.&quot;
                </p>
                <p className="text-[10px] text-dark font-black tracking-widest uppercase mt-2">— Akshay Sahu</p>
              </div>
            </motion.div>

            {/* Final Line */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="text-sm lg:text-base font-bold text-purple border-l-4 border-purple pl-4"
            >
              Welcome to ASF. Where discipline meets results.
            </motion.p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}



