'use client';

import { motion } from 'framer-motion';
import { Dumbbell, Activity, Users, Flower2, Zap, HeartPulse } from 'lucide-react';

const services = [
  {
    title: "Weight Lifting",
    icon: <Dumbbell className="text-purple" size={32} />,
    description: "Weightlifting can help you manage or lose weight, and it can increase your metabolism to help you burn more calories."
  },
  {
    title: "Running",
    icon: <Activity className="text-purple" size={32} />,
    description: "Running is a great cardio exercise that strengthens the heart, improves cardiovascular health, and can help with weight management."
  },
  {
    title: "Personal Training",
    icon: <Users className="text-purple" size={32} />,
    description: "Personal Training generally involves one-on-one or group conditioning sessions with a certified personal trainer."
  },
  {
    title: "Yoga",
    icon: <Flower2 className="text-purple" size={32} />,
    description: "Yoga is a practice that connects the body, breath, and mind. It uses physical postures, breathing exercises, and meditation."
  },
  {
    title: "Body Building",
    icon: <Zap className="text-purple" size={32} />,
    description: "Bodybuilding is an excellent way to increase muscle mass, reduce body fat, and improve overall health and wellbeing."
  },
  {
    title: "Physical Therapy",
    icon: <HeartPulse className="text-purple" size={32} />,
    description: "Physical Therapy focuses on improving a person's physical function and fitness to help them move better and relieve pain."
  }
];


export default function Services() {
  return (
    <section id="services" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="headline-medium mb-4"
        >
          Our Featured Services
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-gray-600 max-w-2xl mx-auto mb-16 text-lg"
        >
          Tailored fitness programs built around your lifestyle, goals, and schedule.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -10, transition: { duration: 0.2 } }}
              className="p-10 bg-white rounded-[40px] border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-purple/10 transition-all text-left flex flex-col items-start group"
            >
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1, type: 'spring', stiffness: 200 }}
                className="w-16 h-16 bg-purple/5 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-purple group-hover:text-white transition-colors duration-300"
              >
                <div className="group-hover:text-white transition-colors">
                  {service.icon}
                </div>
              </motion.div>
              
              <h3 className="text-2xl font-bold text-dark mb-4">{service.title}</h3>
              <p className="text-gray-500 leading-relaxed text-lg">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
