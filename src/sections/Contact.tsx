import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter } from 'lucide-react';

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'kmsadi2004@gmail.com', href: 'mailto:kmsadi2004@gmail.com' },
  { icon: Phone, label: 'Phone', value: '+8801612117307', href: 'tel:+8801234567890' },
  { icon: MapPin, label: 'Location', value: 'Chittagong, Bangladesh', href: '#' },
];

const socialLinks = [
  { icon: Github, href: 'https://github.com/sadi-07', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/kmsadi2004/', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://x.com/idiot_07___', label: 'Twitter' },
];

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-neon-cyan/5 rounded-full blur-[120px]" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* <span className="text-accent font-mono text-sm tracking-wider">LET'S CONNECT</span> */}
          <h2 className="text-4xl md:text-5xl font-bold mt-2">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
            Have a project in mind or want to collaborate? I'd love to hear from you. Let's create something amazing together!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact form */}
          <motion.div
            className="glass-strong rounded-3xl p-8 md:p-10"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>

            <form
              className="space-y-6"
              action="https://formspree.io/f/xwvokpnd"
              method="POST"
            >
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    className="w-full px-4 py-3 bg-secondary/50 border border-glass-border rounded-xl focus:outline-none focus:border-primary transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 bg-secondary/50 border border-glass-border rounded-xl focus:outline-none focus:border-primary transition-colors"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Subject</label>
                <input
                  type="text"
                  name="subject"
                  placeholder="What's this about?"
                  className="w-full px-4 py-3 bg-secondary/50 border border-glass-border rounded-xl focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  rows={5}
                  name="message"
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-3 bg-secondary/50 border border-glass-border rounded-xl focus:outline-none focus:border-primary transition-colors resize-none"
                  required
                />
              </div>

              
              <input
                type="text"
                name="_gotcha"
                style={{ display: "none" }}
              />

              <motion.button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-primary to-neon-cyan text-primary-foreground rounded-xl font-semibold flex items-center justify-center gap-2 neon-border"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Send size={20} />
                Send Message
              </motion.button>
            </form>

          </motion.div>

          {/* Contact info */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-strong rounded-3xl p-8">
              <h3 className="text-2xl font-semibold mb-6">Contact Info</h3>
              <div className="space-y-6">
                {contactInfo.map((item, i) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-4 group"
                    whileHover={{ x: 5 }}
                  >
                    <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                      <item.icon className="text-primary" size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{item.label}</p>
                      <p className="font-medium group-hover:text-primary transition-colors">{item.value}</p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="glass-strong rounded-3xl p-8">
              <h3 className="text-xl font-semibold mb-6">Follow Me</h3>
              <div className="flex gap-4">
                {socialLinks.map((social, i) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all"
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <social.icon size={24} />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* CTA */}
            {/* <div className="glass-strong rounded-3xl p-8 bg-gradient-to-br from-primary/10 to-neon-cyan/10 border-primary/20">
              <h3 className="text-xl font-semibold mb-2">Ready to start a project?</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Let's discuss how we can work together to bring your ideas to life.
              </p>
              <a 
                href="mailto:sadi@email.com"
                className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
              >
                Schedule a Call <Send size={16} />
              </a>
            </div> */}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
