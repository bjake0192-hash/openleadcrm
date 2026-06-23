import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Breakdown() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const features = [
    {
      title: "Visual Pipeline Management",
      desc: "Drag and drop deals across stages. Know exactly where every prospect is in your sales cycle at a glance with our intuitive Kanban-style boards.",
      image: "/pipeline.png",
      bullets: ["Customizable deal stages", "Revenue forecasting", "Automated stage actions", "One-click deal updates"]
    },
    {
      title: "Powerful Admin Controls",
      desc: "Manage your entire team with precision. Set roles, permissions, and monitor activity to keep your data secure without slowing down your reps.",
      image: "/admin.png",
      bullets: ["Granular user roles", "Activity audit logs", "Custom field creation", "Advanced reporting"]
    },
    {
      title: "Integrated Team Messaging",
      desc: "Stop switching context. Chat with your team, share deals, and collaborate directly within the CRM where the work actually happens.",
      image: "/dashboard.png",
      bullets: ["Direct and group chats", "Deal tagging", "File sharing", "Instant notifications"]
    }
  ];

  return (
    <div className="bg-background relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none fixed"></div>
      
      <div className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6"
        >
          Features & Capabilities
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-6xl md:text-7xl lg:text-8xl font-extrabold mb-6 text-foreground tracking-tighter text-balance"
        >
          Built for <span className="text-gradient-primary">Performance</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-2xl md:text-3xl text-mutedForeground leading-relaxed max-w-3xl mx-auto font-medium text-balance"
        >
          Take a deep dive into the tools that will transform your sales process, automate the busywork, and accelerate your growth.
        </motion.p>
      </div>

      <div ref={containerRef} className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32 md:space-y-0 pb-32">
            {features.map((feature, idx) => (
              <div key={idx} className={`flex flex-col md:flex-row gap-16 lg:gap-24 items-center min-h-screen ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="flex-1 space-y-10 py-20">
                  <div className="inline-flex w-20 h-20 rounded-3xl bg-gradient-to-br from-primary/20 to-transparent items-center justify-center border border-primary/20 mb-2 shadow-inner">
                    <span className="text-3xl font-bold text-primary">0{idx + 1}</span>
                  </div>
                  <h2 className="text-5xl lg:text-6xl font-bold text-foreground tracking-tight leading-[1.1]">{feature.title}</h2>
                  <p className="text-2xl text-mutedForeground leading-relaxed font-medium">
                    {feature.desc}
                  </p>
                  <ul className="space-y-6 pt-4">
                    {feature.bullets.map((bullet, i) => (
                      <li key={i} className="flex items-center gap-4 text-foreground font-semibold text-xl">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                          <CheckCircle2 className="w-5 h-5 text-primary" />
                        </div>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex-1 w-full perspective-1000 sticky top-32 h-[80vh] flex items-center justify-center">
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9, rotateY: idx % 2 === 0 ? 10 : -10 }}
                    whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                    viewport={{ once: false, margin: "-20%" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="relative w-full"
                  >
                    <div className="relative rounded-[2.5rem] border border-white/60 bg-white/40 backdrop-blur-3xl shadow-[0_30px_100px_-20px_rgba(0,0,0,0.2)] overflow-hidden p-2 group transition-all duration-700 hover:shadow-glow hover:shadow-primary/30">
                      <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                      <div className="relative rounded-3xl overflow-hidden border border-border/50 bg-muted/30">
                        <img 
                          src={feature.image} 
                          alt={feature.title} 
                          className="w-full h-auto object-cover transform group-hover:scale-[1.03] transition-transform duration-[1.5s] ease-out" 
                        />
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="pb-40 text-center px-4"
      >
        <div className="inline-block p-[1px] rounded-[3rem] bg-gradient-to-r from-primary via-blue-400 to-primary max-w-5xl w-full shadow-2xl">
          <div className="bg-background rounded-[3rem] px-8 py-16 md:px-20 md:py-24 relative overflow-hidden">
            <div className="absolute inset-0 bg-primary/5 blur-3xl"></div>
            <h3 className="text-5xl md:text-6xl font-bold mb-8 relative z-10 tracking-tight">See Openlead in action</h3>
            <p className="text-2xl text-mutedForeground mb-12 relative z-10 max-w-2xl mx-auto font-medium text-balance">
              Ready to transform how your sales team works? Start your free trial today and experience the difference.
            </p>
            <Link
              to="/pricing"
              className="inline-flex px-10 py-5 bg-primary text-white rounded-full font-bold text-xl hover:bg-primary-hover hover:scale-105 transition-all shadow-glow shadow-primary/30 relative z-10 items-center gap-2"
            >
              View Pricing <ArrowRight className="w-6 h-6" />
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
