import { motion } from 'framer-motion';
import { Code2, Lightbulb, Rocket, Users } from 'lucide-react';

const highlights = [
  { icon: Code2, title: 'Clean Code', desc: 'Writing maintainable, scalable solutions' },
  { icon: Lightbulb, title: 'Problem Solver', desc: 'Turning complex problems into simple solutions' },
  { icon: Rocket, title: 'Fast Delivery', desc: 'Shipping quality products on time' },
  { icon: Users, title: 'Team Player', desc: 'Collaborating effectively with teams' },
];

const stats = [
  { value: '10+', label: 'Projects Completed', color: 'from-primary to-neon-pink' },
  { value: '3+', label: 'Years Experience', color: 'from-neon-cyan to-primary' },
  { value: '15+', label: 'Technologies', color: 'from-neon-pink to-primary' },
  { value: '20+', label: 'Happy Clients', color: 'from-primary to-neon-cyan' },
];

export default function About() {
  return (
    <section id="about" className="py-32 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px]" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-mono text-sm tracking-wider">WHO I AM</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2">
            About <span className="gradient-text">Me</span>
          </h2>
        </motion.div>
        
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-strong rounded-3xl p-8 md:p-10">
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                I'm a passionate <span className="text-primary font-semibold">Full Stack Developer</span> from Bangladesh 
                who loves building impactful applications that solve real-world problems. With expertise in modern web 
                technologies, I create seamless user experiences that make a difference.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                My journey started with curiosity about how websites work, and it evolved into a deep passion for 
                creating <span className="text-accent font-semibold">beautiful, performant applications</span>. I believe 
                in writing clean code, continuous learning, and pushing the boundaries of what's possible.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies, contributing to open source, 
                or sharing knowledge with the developer community.
              </p>
            </div>
          </motion.div>
          
          <motion.div
            className="grid grid-cols-2 gap-4"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                className="glass rounded-2xl p-6 hover:border-primary/50 transition-all group"
                whileHover={{ y: -5 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
                  <item.icon className="text-primary" size={24} />
                </div>
                <h3 className="font-semibold mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="glass-strong rounded-2xl p-6 text-center group hover:border-primary/30 transition-all"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className={`text-4xl md:text-5xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground mt-2">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
