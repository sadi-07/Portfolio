import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import plateshare from '../assets/Plate Share.png';
import appstore from '../assets/App Store.png';
import cityfix from '../assets/City Fix.png';
import skillnest from '../assets/Skill Nest.png';

const projects = [
  { 
    id: 'plateshare', 
    name: 'Plate Share', 
    description: 'A community food sharing platform that connects people who want to share food with those in need.',
    tech: ['React', 'Node.js', 'MongoDB', 'Express', 'TailwindCSS'],
    featured: true,
    gradient: 'from-primary via-neon-pink to-primary',
    image: plateshare
  },
  { 
    id: 'cityfix', 
    name: 'City Fix', 
    description: 'Report and track city infrastructure issues easily. Connecting citizens with city officials.',
    tech: ['React', 'Node.js', 'MongoDB', 'Express', 'TailwindCSS'],
    featured: true,
    gradient: 'from-neon-cyan via-primary to-neon-cyan',
    image: cityfix
  },
  { 
    id: 'skillnest', 
    name: 'Skill Nest', 
    description: 'Skill Nest is about learnig skills online, there is mentors who will provide there lessons online.',
    tech: ['React', 'Node.js', 'MongoDB', 'Express', 'TailwindCSS'],
    featured: true,
    gradient: 'from-neon-cyan via-primary to-neon-cyan',
    image: skillnest
  },
  { 
    id: 'appstore', 
    name: 'App Store', 
    description: 'App Store is website where one can get all kinds of apps in one place. It is to provide app service to users, where users can install apps, can see installed apps.',
    tech: ['React', 'Javascript', 'TailwindCSS'],
    featured: false,
    gradient: 'from-neon-pink via-neon-cyan to-neon-pink',
    image: appstore
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6 relative overflow-hidden">
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-neon-cyan/5 rounded-full blur-[150px]" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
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
              <div className="grid md:grid-cols-2 gap-0">

                {/* Project image */}
                <div
                  className={`relative h-64 md:h-auto overflow-hidden ${
                    i % 2 === 1 ? 'md:order-2' : ''
                  }`}
                >
                  <img
                    src={project.image}
                    alt={project.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-40`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                </div>

                {/* Project info */}
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map(t => (
                      <span
                        key={t}
                        className="text-xs px-3 py-1 bg-secondary rounded-full text-primary font-mono"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-2xl md:text-4xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {project.name}
                  </h3>

                  <p className="text-muted-foreground mb-6">
                    {project.description}
                  </p>

                  <div className="flex gap-4">
                    <Link
                      to={`/project/${project.id}`}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:opacity-90 transition-all neon-border"
                    >
                      View Details <ArrowUpRight size={18} />
                    </Link>
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        <motion.h3 
          className="text-4xl font-bold mt-20 mb-8 text-center"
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
              <div className="relative h-40 overflow-hidden">
  <img
    src={project.image}
    alt={project.name}
    className="absolute inset-0 w-full h-full object-cover"
  />
  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-40`} />
</div>

              <div className="p-6">
                <h4 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {project.name}
                </h4>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.slice(0, 3).map(t => (
                    <span key={t} className="text-xs px-2 py-1 bg-secondary rounded text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>
                <Link 
                  to={`/project/${project.id}`} 
                  className="inline-flex items-center gap-2 text-primary hover:underline text-base"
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
