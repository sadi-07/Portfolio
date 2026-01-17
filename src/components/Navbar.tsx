import { motion } from 'framer-motion';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const navItems = ['Home', 'About', 'Skills', 'Services', 'Projects', 'Contact'];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <motion.nav 
      initial={{ y: -80 }} 
      animate={{ y: 0 }} 
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 w-full z-50 glass-strong"
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        <motion.a href="#home" className="font-bold text-2xl gradient-text" whileHover={{ scale: 1.05 }}>
          SADI
        </motion.a>
        <div className="hidden md:flex space-x-8">
          {navItems.map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-muted-foreground hover:text-primary transition-colors font-medium"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -2 }}
            >
              {item}
            </motion.a>
          ))}
        </div>
        <button className="md:hidden text-foreground" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {isOpen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="md:hidden glass-strong p-4 space-y-4">
          {navItems.map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} className="block py-2 text-muted-foreground hover:text-primary" onClick={() => setIsOpen(false)}>{item}</a>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
}
