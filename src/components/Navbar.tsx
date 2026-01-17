import { motion } from 'framer-motion';

const navItems = ['Home', 'About', 'Skills', 'Projects', 'Contact'];

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -80 }} 
      animate={{ y: 0 }} 
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 w-full z-50 glass"
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        <motion.h1 
          className="font-bold text-xl text-primary text-glow"
          whileHover={{ scale: 1.05 }}
        >
          SADI
        </motion.h1>
        <div className="hidden md:flex space-x-8">
          {navItems.map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-muted-foreground hover:text-primary transition-colors duration-300"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -2 }}
            >
              {item}
            </motion.a>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}
