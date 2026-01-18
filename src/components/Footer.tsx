import { Github, Linkedin, Twitter, Heart } from 'lucide-react';

const socialLinks = [
  { icon: Github, href: 'https://github.com/sadi-07' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/kmsadi2004/' },
  { icon: Twitter, href: 'https://x.com/idiot_07___' },
];

export default function Footer() {
  return (
    <footer className="border-t border-glass-border py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h3 className="font-bold text-3xl gradient-text mb-1">SADI</h3>
          <p className="text-muted-foreground text-xl">Full Stack Developer</p>
        </div>
        <div className="flex gap-4">
          {socialLinks.map((social, i) => (
            <a key={i} href={social.href} target="_blank" rel="noopener noreferrer" className="w-10 h-10 glass rounded-xl flex items-center justify-center text-muted-foreground hover:text-primary transition-all">
              <social.icon size={18} />
            </a>
          ))}
        </div>
        {/* <p className="text-muted-foreground text-sm flex items-center gap-1">
          Made with <Heart size={14} className="text-neon-pink fill-neon-pink" /> © 2026
        </p> */}
      </div>
    </footer>
  );
}
