import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';

const projectData: Record<string, {
  name: string;
  description: string;
  tech: string[];
  challenges: string[];
  future: string[];
  live: string;
  github: string;
}> = {
  plateshare: {
    name: 'Plate Share',
    description: 'A community food sharing platform that connects people who want to share food with those in need. Built with a focus on reducing food waste and building community connections.',
    tech: ['React', 'Node.js', 'MongoDB', 'Express', 'Tailwind CSS'],
    challenges: ['Authentication system', 'Real-time notifications', 'Location-based matching'],
    future: ['Mobile app', 'AI-powered food recognition', 'Delivery integration'],
    live: 'https://gorgeous-queijadas-1f02eb.netlify.app/',
    github: 'https://github.com/sadi-07/Plate-Share',
  },
  cityfix: {
    name: 'City Fix',
    description: 'Report and track city infrastructure issues easily. Citizens can report potholes, broken lights, and other issues directly to city officials.',
    tech: ['React', 'Node.js', 'MongoDB', 'Express', 'TailwindCSS'],
    challenges: ['Image uploads', 'Status tracking', 'Role based dashboard'],
    future: ['Analytics dashboard', 'Mobile app', 'City official portal'],
    live: 'https://cheery-alpaca-ae1361.netlify.app/',
    github: 'https://github.com/sadi-07/Cityfix',
  },
  skillnest: {
    name: 'Skill Nest',
    description: 'Skill Nest is about learnig skills online, there is mentors who will provide there lessons online. First you have to create an account and then you can see details about skills and book a session with our mentors.',
    tech: ['React', 'Node.js', 'MongoDB', 'Express', 'TailwindCSS'],
    challenges: ['Image uploads', 'Data storing', 'Authentication implementations'],
    future: ['Analytics dashboard', 'Mobile app', 'Real mentors features'],
    live: 'https://skill-nest-bed73.web.app/',
    github: 'https://github.com/sadi-07/Skill-Nest',
  },
  appstore: {
    name: 'App Store',
    description: 'App Store is website where one can get all kinds of apps in one place. It is to provide app service to users, where users can install apps, can see installed apps.',
    tech: ['React', 'Javascript', 'TailwindCSS'],
    challenges: ['Smooth animations', 'Responsive design', 'Performance optimization'],
    future: ['Mobile App', 'Add Installation features', 'CRUD integration'],
    live: 'https://app-store-07.netlify.app/',
    github: 'https://github.com/sadi-07/App-Store',
  },
};

export default function ProjectDetails() {
  const { id } = useParams<{ id: string }>();
  const project = id ? projectData[id] : null;

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Project not found</h1>
          <Link to="/" className="text-primary hover:underline">Go back home</Link>
        </div>
      </div>
    );
  }

  return (
    <main className="pt-24 pb-16 px-6">
      <motion.div 
        className="max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Link 
          to="/#projects" 
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 transition-colors"
        >
          <ArrowLeft size={20} /> Back to projects
        </Link>

        <h1 className="text-4xl md:text-5xl font-bold mb-4">{project.name}</h1>
        
        <div className="flex flex-wrap gap-2 mb-8">
          {project.tech.map(t => (
            <span key={t} className="text-sm px-4 py-2 bg-secondary rounded-full text-primary">
              {t}
            </span>
          ))}
        </div>

        <div className="glass rounded-2xl p-8 mb-8">
          <h2 className="text-xl font-semibold mb-4">Description</h2>
          <p className="text-muted-foreground leading-relaxed">{project.description}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="glass rounded-2xl p-8">
            <h2 className="text-xl font-semibold mb-4 text-primary">Challenges</h2>
            <ul className="space-y-2">
              {project.challenges.map((c, i) => (
                <li key={i} className="flex items-center gap-2 text-muted-foreground">
                  <span className="w-2 h-2 bg-primary rounded-full" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="glass rounded-2xl p-8">
            <h2 className="text-xl font-semibold mb-4 text-primary">Future Plans</h2>
            <ul className="space-y-2">
              {project.future.map((f, i) => (
                <li key={i} className="flex items-center gap-2 text-muted-foreground">
                  <span className="w-2 h-2 bg-primary rounded-full" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <a 
            href={project.live} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-all neon-border"
          >
            <ExternalLink size={18} /> Live Demo
          </a>
          <a 
            href={project.github} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-all"
          >
            <Github size={18} /> View Code
          </a>
        </div>
      </motion.div>
    </main>
  );
}
