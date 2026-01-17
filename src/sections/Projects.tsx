import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';

const projects = [
  { 
    id: 'plateshare', 
    name: 'Plate Share', 
    description: 'A community food sharing platform that connects people.',
    tech: ['React', 'Node.js', 'MongoDB'],
  },
  { 
    id: 'cityfix', 
    name: 'City Fix', 
    description: 'Report and track city infrastructure issues easily.',
    tech: ['Next.js', 'PostgreSQL', 'Tailwind'],
  },
  { 
    id: 'portfolio', 
    name: 'Portfolio', 
    description: 'Personal portfolio showcasing my work and skills.',
    tech: ['React', 'Framer Motion', 'Tailwind'],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2 
          className="text-3xl md:text-4xl font-bold mb-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          My <span className="text-primary">Projects</span>
        </motion.h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              className="glass rounded-2xl overflow-hidden group"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <div className="h-48 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <span className="text-6xl font-bold text-primary/30">{project.name[0]}</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {project.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map(t => (
                    <span key={t} className="text-xs px-3 py-1 bg-secondary rounded-full text-primary">
                      {t}
                    </span>
                  ))}
                </div>
                <Link 
                  to={`/project/${project.id}`} 
                  className="inline-flex items-center gap-2 text-primary hover:underline"
                >
                  View Details <ExternalLink size={16} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
