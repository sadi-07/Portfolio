import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';

const projects = [
  { 
    id: 'plateshare', 
    name: 'Plate Share', 
    description: 'A community food sharing platform that connects people who want to share food with those in need.',
    tech: ['React', 'Node.js', 'MongoDB', 'Express'],
    featured: true,
    gradient: 'from-primary via-neon-pink to-primary',
  },
  { 
    id: 'cityfix', 
    name: 'City Fix', 
    description: 'Report and track city infrastructure issues easily. Connecting citizens with city officials.',
    tech: ['Next.js', 'PostgreSQL', 'Tailwind', 'MapBox'],
    featured: true,
    gradient: 'from-neon-cyan via-primary to-neon-cyan',
  },
  { 
    id: 'portfolio', 
    name: 'Portfolio', 
    description: 'Personal portfolio showcasing my projects, skills, and experience as a developer.',
    tech: ['React', 'TypeScript', 'Framer Motion'],
    featured: false,
    gradient: 'from-neon-pink via-neon-cyan to-neon-pink',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-neon-cyan/5 rounded-full blur-[150px]" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-accent font-mono text-sm tracking-wider">MY WORK</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2">
            Featured <span className="gradient-text">Projects</span>
          </h2>
        </motion.div>
        
        <div className="space-y-8">
          {projects.filter(p => p.featured).map((project, i) => (
            <motion.div
              key={project.id}
              className="glass-strong rounded-3xl overflow-hidden group"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <div className={`grid md:grid-cols-2 gap-0 ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                {/* Project image/visual */}
                <div className={`h-64 md:h-auto bg-gradient-to-br ${project.gradient} relative overflow-hidden ${i % 2 === 1 ? 'md:order-2' : ''}`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.span 
                      className="text-[120px] md:text-[180px] font-bold text-white/10"
                      whileHover={{ scale: 1.1 }}
                    >
                      {project.name[0]}
                    </motion.span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-glass/80 to-transparent" />
                </div>
                
                {/* Project info */}
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map(t => (
                      <span key={t} className="text-xs px-3 py-1 bg-secondary rounded-full text-primary font-mono">
                        {t}
                      </span>
                    ))}
                  </div>
                  
                  <h3 className="text-2xl md:text-3xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {project.name}
                  </h3>
                  
                  <p className="text-muted-foreground mb-6">{project.description}</p>
                  
                  <div className="flex gap-4">
                    <Link 
                      to={`/project/${project.id}`} 
                      className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:opacity-90 transition-all neon-border"
                    >
                      View Details <ArrowUpRight size={18} />
                    </Link>
                    <a 
                      href="#" 
                      className="w-12 h-12 glass rounded-xl flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Other projects grid */}
        <motion.h3 
          className="text-2xl font-bold mt-20 mb-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Other <span className="text-primary">Projects</span>
        </motion.h3>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.filter(p => !p.featured).map((project, i) => (
            <motion.div
              key={project.id}
              className="glass rounded-2xl overflow-hidden group hover:border-primary/30 transition-all"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <div className={`h-40 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative`}>
                <span className="text-6xl font-bold text-white/20">{project.name[0]}</span>
              </div>
              <div className="p-6">
                <h4 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {project.name}
                </h4>
                <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.slice(0, 3).map(t => (
                    <span key={t} className="text-xs px-2 py-1 bg-secondary rounded text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>
                <Link 
                  to={`/project/${project.id}`} 
                  className="inline-flex items-center gap-2 text-primary hover:underline text-sm"
                >
                  View Details <ExternalLink size={14} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
