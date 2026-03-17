'use client';

import { motion } from 'framer-motion';
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import { HeroHighlight, Highlight } from "@/components/ui/HeroHighlight";

const bioParagraphs = [
  "In a city where ambition never sleeps, Akshay Sahu arrived in Dubai with a single mission: to help driven professionals and entrepreneurs build not just bodies but bodies and lives that can sustain success.",
  "As a high-performance coach and the founder of ASF Health and Fitness Success, Akshay is known for helping clients achieve total transformation. Years ago, like many of his clients today, he was juggling the chaos of business stress and an unpredictable schedule with what was always important but kept urgent. That changed when burnout crept in.",
  "Determined to take control, Akshay immersed himself in the science of human performance, studying fitness, nutrition, mindset, and recovery, not just from books but from real-life experimentation and coaching. What started as self-improvement quickly evolved into a calling. That calling became ASF.",
  "ASF isn't just a personal training company. It's a lifestyle performance brand built on the belief that health is the foundation of sustained greatness in business, leadership, and in life. Today, ASF empowers hundreds of busy professionals across Dubai to reclaim their energy, build resilient bodies, and become the strongest version of themselves without spending hours in the gym or giving up their lifestyle.",
  "Through science-based coaching, data-driven training, and behaviour change techniques, Akshay and the ASF team have created a new standard for elite health transformation in the Middle East.",
];

export default function Founder() {
  return (
    <section id="founder" className="py-24 bg-[#F8F8F8] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left: Founder Photo with 3D Card Effect */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <CardContainer className="inter-var">
              <CardBody className="bg-white relative group/card dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] border-black/[0.1] w-full h-[500px] lg:h-[700px] rounded-3xl p-2 border">
                <CardItem translateZ="100" className="w-full h-full">
                  <img
                    src="/AKshay.jpg"
                    className="h-full w-full object-cover rounded-2xl group-hover/card:shadow-xl"
                    alt="Akshay Sahu — Founder, ASF Health and Fitness"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-2xl" />
                </CardItem>
              </CardBody>
            </CardContainer>
          </motion.div>

          {/* Right: Founder Bio */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-label mb-4">THE FOUNDER</span>

            <h2 className="headline-medium mb-8">
              Meet Our Founder
            </h2>

            <div className="space-y-5 text-gray-600 text-base leading-relaxed mb-10">
              {bioParagraphs.map((para, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.08, duration: 0.6 }}
                >
                  {para}
                </motion.p>
              ))}
            </div>

            {/* Quote */}
            <motion.div
              initial={{ scale: 1.0, opacity: 0 }}
              whileInView={{ scale: 1.02, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="mb-8"
            >
              <HeroHighlight containerClassName="h-auto py-6 bg-transparent justify-start" className="w-full">
                <p className="text-xl md:text-2xl font-bold text-purple italic leading-snug">
                  &quot;When you train the body, <Highlight className="text-white">you train the mind</Highlight>. And when you align both, you&apos;re unstoppable.&quot;
                </p>
                <p className="text-dark font-black tracking-widest uppercase text-sm mt-3">— Akshay Sahu</p>
              </HeroHighlight>
            </motion.div>

            {/* Closing Line */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="text-lg font-bold text-purple"
            >
              Welcome to ASF. Where discipline meets results, and health becomes your greatest asset.
            </motion.p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}



