import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="max-w-4xl mx-auto py-24 px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          About <span className="text-primary">Me</span>
        </h2>
        <div className="glass rounded-2xl p-8">
          <p className="text-muted-foreground text-lg leading-relaxed">
            I'm a passionate developer who loves building impactful full-stack applications like Plate Share. 
            I enjoy clean UI, solving real problems, and learning modern web technologies. With expertise in 
            React, Node.js, and MongoDB, I create seamless user experiences that make a difference.
          </p>
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { label: 'Projects', value: '10+' },
              { label: 'Years Exp', value: '3+' },
              { label: 'Tech Stack', value: '15+' },
              { label: 'Clients', value: '20+' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                className="p-4"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-3xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
