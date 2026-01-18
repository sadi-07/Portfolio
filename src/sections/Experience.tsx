import { motion } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';

const experiences = [
  // {
  //   type: 'work',
  //   title: 'Full Stack Developer',
  //   company: 'Tech Solutions Inc.',
  //   period: '2023 - Present',
  //   description: 'Leading development of enterprise web applications using React, Node.js, and MongoDB. Improved performance by 40% and reduced load times.',
  // },
  // {
  //   type: 'work',
  //   title: 'Frontend Developer',
  //   company: 'Digital Agency BD',
  //   period: '2022 - 2023',
  //   description: 'Built responsive web applications for clients using React and Tailwind CSS. Collaborated with design teams to implement pixel-perfect UIs.',
  // },
  {
    type: 'education',
    title: 'B.Sc. in Computer Science',
    company: 'International Islamic University Chittagong',
    period: '2025 - On Going',
    description: 'Focused on web technologies, algorithms, and software engineering principles.',
  },
  {
    type: 'education',
    title: 'Intermediate in Science',
    company: 'Hathazari Govt. College',
    period: '2022 - 2023',
    description: 'Focused on web technologies, algorithms, and software engineering principles.',
  },
  // {
  //   type: 'work',
  //   title: 'Junior Developer',
  //   company: 'StartupXYZ',
  //   period: '2021 - 2022',
  //   description: 'Started my professional journey building web solutions. Learned agile methodologies and collaborative development.',
  // },
];

export default function Experience() {
  return (
    <section id="experience" className="py-32 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-neon-pink/5 rounded-full blur-[120px]" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* <span className="text-accent font-mono text-sm tracking-wider">MY JOURNEY</span> */}
          <h2 className="text-4xl md:text-5xl font-bold mt-2">
            Experience & <span className="gradient-text">Education</span>
          </h2>
        </motion.div>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-neon-cyan to-neon-pink" />
          
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              className={`relative flex items-center mb-12 ${
                i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              {/* Timeline dot */}
              <motion.div 
                className="absolute left-8 md:left-1/2 w-4 h-4 -ml-2 rounded-full bg-primary neon-border z-10"
                whileInView={{ scale: [1, 1.3, 1] }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              />
              
              {/* Content card */}
              <div className={`ml-16 md:ml-0 md:w-[45%] ${i % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                <motion.div
                  className="glass-strong rounded-2xl p-6 hover:border-primary/30 transition-all group"
                  whileHover={{ y: -5 }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      exp.type === 'work' ? 'bg-primary/20' : 'bg-neon-cyan/20'
                    }`}>
                      {exp.type === 'work' ? (
                        <Briefcase className="text-primary" size={20} />
                      ) : (
                        <GraduationCap className="text-accent" size={20} />
                      )}
                    </div>
                    <span className="text-sm text-muted-foreground font-mono">{exp.period}</span>
                  </div>
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">{exp.title}</h3>
                  <p className="text-primary/80 text-sm mb-2">{exp.company}</p>
                  <p className="text-muted-foreground text-sm">{exp.description}</p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
