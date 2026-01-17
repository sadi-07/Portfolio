import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <motion.div
        className="max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          Get In <span className="text-primary">Touch</span>
        </h2>
        <div className="glass rounded-2xl p-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <motion.div 
              className="flex flex-col items-center gap-4"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                <Mail className="text-primary" size={28} />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Email</h3>
                <p className="text-muted-foreground">sadi@email.com</p>
              </div>
            </motion.div>
            <motion.div 
              className="flex flex-col items-center gap-4"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                <Phone className="text-primary" size={28} />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Phone</h3>
                <p className="text-muted-foreground">+880 1234 567890</p>
              </div>
            </motion.div>
            <motion.div 
              className="flex flex-col items-center gap-4"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                <MapPin className="text-primary" size={28} />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Location</h3>
                <p className="text-muted-foreground">Dhaka, Bangladesh</p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
