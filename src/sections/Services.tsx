import { motion } from 'framer-motion';
import { Code, Layout, Server, Smartphone, Zap, Shield } from 'lucide-react';

const services = [
  {
    icon: Layout,
    title: 'UI/UX Design',
    description: 'Creating beautiful, intuitive interfaces that users love. Focus on user experience and modern design trends.',
    color: 'from-primary to-neon-pink',
  },
  {
    icon: Code,
    title: 'Frontend Development',
    description: 'Building responsive, performant web applications using React, Next.js, and modern frameworks.',
    color: 'from-neon-cyan to-primary',
  },
  {
    icon: Server,
    title: 'Backend Development',
    description: 'Developing robust APIs and server-side solutions with Node.js, Express, and various databases.',
    color: 'from-neon-pink to-neon-cyan',
  },
  {
    icon: Smartphone,
    title: 'Responsive Design',
    description: 'Ensuring your application works flawlessly across all devices and screen sizes.',
    color: 'from-primary to-neon-cyan',
  },
  {
    icon: Zap,
    title: 'Performance Optimization',
    description: 'Optimizing applications for speed and efficiency. Fast loading times and smooth interactions.',
    color: 'from-neon-pink to-primary',
  },
  {
    icon: Shield,
    title: 'Security Best Practices',
    description: 'Implementing security measures to protect your application and user data from threats.',
    color: 'from-neon-cyan to-neon-pink',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px]" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* <span className="text-accent font-mono text-sm tracking-wider">WHAT I OFFER</span> */}
          <h2 className="text-4xl md:text-5xl font-bold mt-2">
            My <span className="gradient-text">Services</span>
          </h2>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              className="glass-strong rounded-2xl p-8 group hover:border-primary/30 transition-all relative overflow-hidden"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
            >
              {/* Hover gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
              
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <service.icon className="text-white" size={28} />
              </div>
              
              <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
