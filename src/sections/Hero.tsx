import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, ChevronDown } from 'lucide-react';
import profilePhoto from '@/assets/profile-photo.jpg';
import suit from '@/assets/Suit.jpg';
import panjabi from '@/assets/Panjabi.jpg';

const socialLinks = [
  { icon: Github, href: 'https://github.com/sadi-07', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/kmsadi2004/', label: 'LinkedIn' },
  // { icon: Twitter, href: 'https://x.com/idiot_07___', label: 'Twitter' },
];

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 grid-pattern" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
      
      {/* Floating orbs */}
      <motion.div 
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px]"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-neon-cyan/15 rounded-full blur-[100px]"
        animate={{ 
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute top-1/2 right-1/3 w-[300px] h-[300px] bg-neon-pink/10 rounded-full blur-[80px]"
        animate={{ 
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center lg:text-left order-2 lg:order-1"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-6"
            >
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-sm text-muted-foreground">Available for work</span>
            </motion.div>
            
            <motion.h1 
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Hi, I'm{' '}
              <span className="gradient-text">Khaled</span>
              <br />
              <span className="gradient-text-pink">Mahmud Sadi</span>
            </motion.h1>
            
            <motion.div 
              className="text-xl md:text-2xl text-muted-foreground mb-8 font-mono"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <span className="text-accent">&lt;</span>
              <span className="text-primary">Full Stack Developer</span>
              <span className="text-accent"> /&gt;</span>
            </motion.div>
            
            <motion.p
              className="text-muted-foreground text-lg mb-8 max-w-lg mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              I craft beautiful, performant web applications that solve real-world problems. 
              Passionate about clean code and exceptional user experiences.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <a 
                href="/ResumeOfSadi.pdf"
                download="ResumeOfSadi.pdf"
                className="px-8 py-4 bg-gradient-to-r from-primary to-neon-pink text-primary-foreground rounded-xl font-semibold hover:opacity-90 transition-all neon-border text-center"
              >
                Download Resume
              </a>
              <a 
                href="#projects" 
                className="px-8 py-4 glass rounded-xl font-semibold hover:bg-secondary transition-all text-center group"
              >
                View Work <span className="inline-block group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </motion.div>
            
            {/* Social links */}
            <motion.div 
              className="flex justify-center lg:justify-start gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              {socialLinks.map((social, i) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 glass rounded-xl flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                >
                  <social.icon size={22} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
          
          {/* Profile photo */}
          <motion.div 
            className="relative order-1 lg:order-2 flex justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative">
              {/* Glow effect behind image */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-neon-pink/30 to-neon-cyan/40 rounded-full blur-3xl scale-110 animate-pulse-glow" />
              
              {/* Rotating border */}
              <motion.div 
                className="absolute -inset-4 rounded-full opacity-75"
                style={{
                  background: 'conic-gradient(from 0deg, hsl(var(--neon)), hsl(var(--neon-cyan)), hsl(var(--neon-pink)), hsl(var(--neon)))',
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />
              
              {/* Image container */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-background">
                <img 
                  
                  src={panjabi}
                  //src={suit} 
                  //src={profilePhoto} 
                  alt="Khaled Mahmud Sadi"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Floating badges */}
              {/* <motion.div 
                className="absolute -right-4 top-10 glass-strong px-4 py-2 rounded-xl"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="text-sm font-semibold">3+ Years Exp</span>
              </motion.div>
              
              <motion.div 
                className="absolute -left-4 bottom-20 glass-strong px-4 py-2 rounded-xl"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                <span className="text-sm font-semibold text-accent">10+ Projects</span>
              </motion.div> */}
            </div>
          </motion.div>
        </div>
        
        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ delay: 1.5, duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="text-muted-foreground" size={32} />
        </motion.div>
      </div>
    </section>
  );
}
