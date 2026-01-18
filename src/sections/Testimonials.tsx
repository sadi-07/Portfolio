import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CEO, TechStartup',
    content: 'Sadi delivered an exceptional product that exceeded our expectations. His attention to detail and problem-solving skills are remarkable.',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'Product Manager, InnovateCo',
    content: 'Working with Sadi was a pleasure. He understood our vision and translated it into a beautiful, functional application.',
    rating: 5,
  },
  {
    name: 'Emily Brown',
    role: 'Founder, DesignHub',
    content: 'Highly professional and incredibly skilled. Sadi brings both technical expertise and creative thinking to every project.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-32 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-neon-pink/5 rounded-full blur-[120px]" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* <span className="text-accent font-mono text-sm tracking-wider">CLIENT FEEDBACK</span> */}
          <h2 className="text-4xl md:text-5xl font-bold mt-2">
            What People <span className="gradient-text">Say</span>
          </h2>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              className="glass-strong rounded-2xl p-8 relative group"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -5 }}
            >
              <Quote className="absolute top-6 right-6 text-primary/20" size={40} />
              
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, j) => (
                  <Star key={j} className="text-yellow-400 fill-yellow-400" size={18} />
                ))}
              </div>
              
              <p className="text-muted-foreground mb-6 relative z-10 leading-relaxed">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-neon-cyan flex items-center justify-center text-white font-bold">
                  {testimonial.name[0]}
                </div>
                <div>
                  <h4 className="font-semibold">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
