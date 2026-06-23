import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, BarChart3, Users, Zap, ShieldCheck, CheckCircle2, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const heroImage = "/dashboard.png";
  
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  // Apple-style 3D Hero Animation
  const rotateX = useTransform(scrollYProgress, [0, 0.5], [15, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.9, 1.05]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, -50]);

  return (
    <div className="flex flex-col min-h-screen overflow-hidden bg-background">
      {/* Background Orbs */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/15 blur-[120px] mix-blend-multiply animate-blob"></div>
        <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-200/30 blur-[120px] mix-blend-multiply animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-20%] left-[20%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[120px] mix-blend-multiply animate-blob animation-delay-4000"></div>
      </div>

      {/* Cinematic Hero Section */}
      <section ref={heroRef} className="relative pt-24 pb-32 min-h-[140vh]">
        <div className="sticky top-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center perspective-1000">
          <motion.div
            style={{ opacity }}
            className="max-w-5xl mx-auto"
          >
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-[4rem] md:text-7xl lg:text-[7rem] font-extrabold tracking-tighter text-foreground mb-6 leading-[1.05] text-balance"
            >
              The CRM built for <br/>
              <span className="text-gradient-primary">closing deals.</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
              className="text-2xl md:text-3xl text-mutedForeground mb-10 leading-relaxed max-w-3xl mx-auto text-balance font-medium"
            >
              A clean, powerful, and intelligent sales platform that gets out of your way so you can focus on revenue.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                to="/pricing"
                className="group relative w-full sm:w-auto px-10 py-5 bg-foreground text-white rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-foreground/20 transition-all flex items-center justify-center gap-2 overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
                <span className="relative z-10 flex items-center gap-2">Start your free trial <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Apple-style 3D Dashboard Preview */}
          <motion.div
            style={{ rotateX, scale, y }}
            className="mt-20 relative mx-auto max-w-6xl transform-style-3d z-20"
          >
            <div className="absolute -inset-4 bg-gradient-to-b from-primary/30 to-blue-500/10 rounded-[2.5rem] blur-2xl opacity-50"></div>
            <div className="relative rounded-3xl border border-white/60 bg-white/40 backdrop-blur-2xl shadow-[0_30px_100px_-20px_rgba(0,0,0,0.2)] overflow-hidden ring-1 ring-black/5">
              <div className="bg-white/60 backdrop-blur-xl px-4 py-4 border-b border-white/40 flex items-center justify-between">
                <div className="flex gap-2">
                  <div className="w-3.5 h-3.5 rounded-full bg-red-400 shadow-inner"></div>
                  <div className="w-3.5 h-3.5 rounded-full bg-yellow-400 shadow-inner"></div>
                  <div className="w-3.5 h-3.5 rounded-full bg-green-400 shadow-inner"></div>
                </div>
                <div className="bg-white/50 rounded-lg px-24 py-1.5 text-xs font-medium text-mutedForeground shadow-sm">app.openlead.com</div>
                <div className="w-16"></div> {/* Spacer for balance */}
              </div>
              <div className="relative aspect-[16/9] bg-muted/20">
                <img 
                  src={heroImage} 
                  alt="Openlead CRM Dashboard" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.05)] pointer-events-none rounded-b-3xl"></div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* High-End Salesforce/Apple Sticky Features */}
      <section className="py-32 bg-white relative z-20 rounded-[3rem] shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-24">
            <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6 tracking-tight text-balance">
              Everything you need. <br/>
              <span className="text-mutedForeground">Brilliantly executed.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center mb-32">
            <div className="order-2 md:order-1 space-y-8">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-8">
                <BarChart3 className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-4xl font-bold text-foreground tracking-tight">Actionable Insights</h3>
              <p className="text-xl text-mutedForeground leading-relaxed">
                Beautiful dashboards that tell you exactly what you need to know about your pipeline health, conversion rates, and team performance in real-time. No configuration required.
              </p>
              <Link to="/breakdown" className="inline-flex items-center gap-2 text-primary font-semibold text-lg hover:text-primary-hover transition-colors group">
                Explore reporting <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="order-1 md:order-2">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-primary/10 border border-border/50 bg-muted group">
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none"></div>
                <img src="/dashboard.png" alt="Analytics" className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700" />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-blue-500/10 border border-border/50 bg-muted group">
                <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none"></div>
                <img src="/pipeline.png" alt="Pipeline" className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700" />
              </div>
            </div>
            <div className="space-y-8">
              <div className="w-16 h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-8">
                <Zap className="w-8 h-8 text-blue-500" />
              </div>
              <h3 className="text-4xl font-bold text-foreground tracking-tight">Visual Pipeline</h3>
              <p className="text-xl text-mutedForeground leading-relaxed">
                Drag and drop deals across stages. Know exactly where every prospect is in your sales cycle at a glance with our intuitive Kanban-style boards.
              </p>
              <Link to="/breakdown" className="inline-flex items-center gap-2 text-blue-500 font-semibold text-lg hover:text-blue-600 transition-colors group">
                See pipeline tools <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Bento Grid for secondary features */}
      <section className="py-32 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-10 rounded-[2.5rem] group hover:border-primary/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-500 bg-white"
            >
              <div className="w-14 h-14 rounded-2xl bg-foreground flex items-center justify-center mb-8">
                <Users className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Team Sync</h3>
              <p className="text-mutedForeground text-lg leading-relaxed">
                Built-in messaging, task assignments, and shared lead feeds keep everyone aligned without leaving the CRM.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass-card p-10 rounded-[2.5rem] group hover:border-blue-500/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-500 bg-white"
            >
              <div className="w-14 h-14 rounded-2xl bg-blue-500 flex items-center justify-center mb-8">
                <ShieldCheck className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Enterprise Security</h3>
              <p className="text-mutedForeground text-lg leading-relaxed">
                Granular permission controls, detailed audit logs, and bank-grade encryption to keep your data absolutely safe.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Epic CTA Section */}
      <section className="py-32 relative z-10 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto bg-foreground rounded-[3rem] p-16 md:p-24 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 opacity-30 mix-blend-screen"></div>
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/3 opacity-20 mix-blend-screen"></div>
          
          <div className="relative z-10">
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight text-balance">
              Ready to scale your sales?
            </h2>
            <p className="text-2xl text-gray-300 mb-12 max-w-2xl mx-auto font-medium text-balance">
              Join thousands of sales professionals who have switched to Openlead for a cleaner, faster CRM experience.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link
                to="/pricing"
                className="px-10 py-5 bg-white text-foreground rounded-full font-bold text-xl hover:scale-105 transition-transform duration-300 shadow-[0_0_40px_rgba(255,255,255,0.3)]"
              >
                Start free trial
              </Link>
              <Link
                to="/contact"
                className="px-10 py-5 bg-white/10 text-white backdrop-blur-md rounded-full font-bold text-xl hover:bg-white/20 transition-all border border-white/20"
              >
                Talk to Sales
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
