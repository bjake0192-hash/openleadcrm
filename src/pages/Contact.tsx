import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-20 pb-32 bg-background relative overflow-hidden min-h-screen">
      {/* Animated Background Orbs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 animate-pulse-slow mix-blend-multiply"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/3 animate-blob mix-blend-multiply"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
              Get in Touch
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-foreground tracking-tight leading-[1.1]">
              Let's talk about your <br/>
              <span className="text-gradient-primary">sales process</span>
            </h1>
            <p className="text-xl text-mutedForeground mb-12 max-w-lg leading-relaxed">
              Whether you have a question about features, pricing, or anything else, our team is ready to answer all your questions.
            </p>
            
            <div className="space-y-8">
              <motion.div 
                whileHover={{ x: 10 }}
                className="flex items-start gap-5 group cursor-pointer"
              >
                <div className="w-14 h-14 rounded-2xl bg-white border border-border shadow-sm flex items-center justify-center shrink-0 group-hover:border-primary/50 group-hover:shadow-glow group-hover:shadow-primary/20 transition-all duration-300">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1 text-foreground group-hover:text-primary transition-colors">Email Us</h3>
                  <p className="text-mutedForeground mb-1">Our friendly team is here to help.</p>
                  <span className="text-foreground font-semibold">hello@openlead.com</span>
                </div>
              </motion.div>
              
              <motion.div 
                whileHover={{ x: 10 }}
                className="flex items-start gap-5 group cursor-pointer"
              >
                <div className="w-14 h-14 rounded-2xl bg-white border border-border shadow-sm flex items-center justify-center shrink-0 group-hover:border-primary/50 group-hover:shadow-glow group-hover:shadow-primary/20 transition-all duration-300">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1 text-foreground group-hover:text-primary transition-colors">Office</h3>
                  <p className="text-mutedForeground mb-1">Come say hello at our HQ.</p>
                  <span className="text-foreground font-semibold">100 Innovation Drive, SF, CA 94103</span>
                </div>
              </motion.div>
              
              <motion.div 
                whileHover={{ x: 10 }}
                className="flex items-start gap-5 group cursor-pointer"
              >
                <div className="w-14 h-14 rounded-2xl bg-white border border-border shadow-sm flex items-center justify-center shrink-0 group-hover:border-primary/50 group-hover:shadow-glow group-hover:shadow-primary/20 transition-all duration-300">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1 text-foreground group-hover:text-primary transition-colors">Phone</h3>
                  <p className="text-mutedForeground mb-1">Mon-Fri from 8am to 5pm.</p>
                  <span className="text-foreground font-semibold">+1 (555) 000-0000</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative"
          >
            {/* Form Glow Effect behind the card */}
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-blue-500 rounded-[2.5rem] blur-xl opacity-20 animate-pulse-slow"></div>
            
            <div className="glass-card rounded-[2.5rem] p-8 md:p-12 relative">
              <h2 className="text-3xl font-bold mb-8 text-foreground">Send us a message</h2>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="firstName" className="text-sm font-semibold text-foreground ml-1">First Name</label>
                    <input 
                      type="text" 
                      id="firstName" 
                      className="w-full px-5 py-4 rounded-2xl border border-border bg-white/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
                      placeholder="Jane"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="lastName" className="text-sm font-semibold text-foreground ml-1">Last Name</label>
                    <input 
                      type="text" 
                      id="lastName" 
                      className="w-full px-5 py-4 rounded-2xl border border-border bg-white/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
                      placeholder="Smith"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-semibold text-foreground ml-1">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full px-5 py-4 rounded-2xl border border-border bg-white/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
                    placeholder="jane@company.com"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="company" className="text-sm font-semibold text-foreground ml-1">Company</label>
                  <input 
                    type="text" 
                    id="company" 
                    className="w-full px-5 py-4 rounded-2xl border border-border bg-white/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
                    placeholder="Acme Corp"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-semibold text-foreground ml-1">Message</label>
                  <textarea 
                    id="message" 
                    rows={4}
                    className="w-full px-5 py-4 rounded-2xl border border-border bg-white/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all resize-none"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full py-4 mt-2 bg-primary text-white rounded-2xl font-bold text-lg hover:bg-primary-hover hover:shadow-glow hover:shadow-primary/40 hover:-translate-y-1 transition-all flex items-center justify-center gap-2"
                >
                  Send Message <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
