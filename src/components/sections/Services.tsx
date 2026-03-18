'use client';

import { motion } from 'framer-motion';
import { Dumbbell, Activity, Users, Flower2, Zap, HeartPulse } from 'lucide-react';

const services = [
  {
    title: "Weight Lifting",
    icon: <Dumbbell size={32} />,
    description: "Weightlifting can help you manage or lose weight, and it can increase your metabolism to help you burn more calories."
  },
  {
    title: "Running",
    icon: <Activity size={32} />,
    description: "Running is a great cardio exercise that strengthens the heart, improves cardiovascular health, and can help with weight management."
  },
  {
    title: "Personal Training",
    icon: <Users size={32} />,
    description: "Personal Training generally involves one-on-one or group conditioning sessions with a certified personal trainer."
  },
  {
    title: "Yoga",
    icon: <Flower2 size={32} />,
    description: "Yoga is a practice that connects the body, breath, and mind. It uses physical postures, breathing exercises, and meditation."
  },
  {
    title: "Body Building",
    icon: <Zap size={32} />,
    description: "Bodybuilding is an excellent way to increase muscle mass, reduce body fat, and improve overall health and wellbeing."
  },
  {
    title: "Physical Therapy",
    icon: <HeartPulse size={32} />,
    description: "Physical Therapy focuses on improving a person's physical function and fitness to help them move better and relieve pain."
  }
];


export default function Services() {
  return (
    <section id="services" className="h-screen flex items-center bg-white overflow-hidden py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-dark mb-2">
            Our Featured Services
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto text-sm lg:text-base">
            Tailored fitness programs built around your lifestyle, goals, and schedule.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="p-6 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-purple/5 transition-all text-left flex flex-col items-start group"
            >
              <div
                className="w-10 h-10 bg-purple/5 rounded-xl flex items-center justify-center mb-4 group-hover:bg-purple transition-colors duration-300"
              >
                <div className="scale-75 text-purple group-hover:text-white transition-colors">
                  {service.icon}
                </div>
              </div>

              <h3 className="text-lg lg:text-xl font-bold text-dark mb-2">{service.title}</h3>
              <p className="text-gray-500 leading-relaxed text-xs lg:text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
