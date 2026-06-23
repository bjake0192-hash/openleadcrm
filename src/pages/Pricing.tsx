import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(true);

  const plans = [
    {
      name: "Starter",
      desc: "Perfect for small teams just getting started.",
      price: isAnnual ? 29 : 39,
      features: [
        "Up to 3 users",
        "Basic Pipeline Management",
        "Standard Reporting",
        "Email Support",
        "1,000 Contacts"
      ]
    },
    {
      name: "Professional",
      desc: "Everything you need to scale your sales.",
      price: isAnnual ? 79 : 99,
      popular: true,
      features: [
        "Up to 10 users",
        "Advanced Pipeline Management",
        "Custom Deal Stages",
        "Priority Support",
        "10,000 Contacts",
        "Team Messaging",
        "API Access"
      ]
    },
    {
      name: "Enterprise",
      desc: "Advanced controls and unlimited power.",
      price: isAnnual ? 199 : 249,
      features: [
        "Unlimited users",
        "Enterprise Admin Controls",
        "Dedicated Account Manager",
        "24/7 Phone Support",
        "Unlimited Contacts",
        "Custom Integrations",
        "Audit Logs"
      ]
    }
  ];

  return (
    <div className="pt-20 pb-32 bg-background relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px] mix-blend-multiply"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold mb-6 text-foreground tracking-tight"
          >
            Simple, transparent <span className="text-gradient-primary">pricing</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-mutedForeground mb-12"
          >
            No hidden fees. No surprise charges. Choose the plan that fits your team.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center justify-center gap-4 bg-muted/50 p-2 rounded-full border border-border"
          >
            <button 
              onClick={() => setIsAnnual(false)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${!isAnnual ? 'bg-white shadow-sm text-foreground' : 'text-mutedForeground hover:text-foreground'}`}
            >
              Monthly
            </button>
            <button 
              onClick={() => setIsAnnual(true)}
              className={`px-6 py-2 rounded-full font-medium transition-all flex items-center gap-2 ${isAnnual ? 'bg-white shadow-sm text-foreground' : 'text-mutedForeground hover:text-foreground'}`}
            >
              Annually <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-bold">Save 20%</span>
            </button>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto relative">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + (i * 0.1) }}
              className={`relative rounded-[2.5rem] bg-white border p-10 flex flex-col transition-all duration-500 hover:-translate-y-4 ${
                plan.popular 
                  ? 'border-transparent shadow-[0_20px_80px_-15px_rgba(50,204,204,0.3)] scale-105 z-10 lg:scale-110' 
                  : 'border-border/60 shadow-xl hover:shadow-2xl hover:shadow-primary/10'
              }`}
            >
              {plan.popular && (
                <>
                  <div className="absolute -inset-[2px] bg-gradient-to-b from-primary via-blue-500 to-primary rounded-[2.5rem] z-[-1] opacity-50 blur-[2px]"></div>
                  <div className="absolute -inset-[1px] bg-gradient-to-b from-primary via-blue-500 to-primary rounded-[2.5rem] z-[-1]"></div>
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-blue-500 text-white px-6 py-2 rounded-full text-sm font-bold tracking-wide flex items-center gap-2 shadow-lg shadow-primary/30 border border-white/20">
                    <Sparkles className="w-4 h-4" /> MOST POPULAR
                  </div>
                </>
              )}
              
              <div className="mb-10">
                <h3 className="text-3xl font-bold text-foreground mb-4 tracking-tight">{plan.name}</h3>
                <p className="text-mutedForeground text-lg leading-relaxed font-medium">{plan.desc}</p>
              </div>
              
              <div className="mb-8">
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-extrabold text-foreground">${plan.price}</span>
                </div>
                <div className="text-mutedForeground font-medium mt-1">per user / per month</div>
                <div className="text-sm text-mutedForeground mt-1 opacity-70">
                  {isAnnual ? 'Billed annually' : 'Billed monthly'}
                </div>
              </div>
              
              <Link
                to="/contact"
                className={`w-full py-4 rounded-xl font-bold text-lg text-center transition-all duration-300 mb-8 ${
                  plan.popular 
                    ? 'bg-primary text-white hover:bg-primary-hover hover:shadow-glow hover:shadow-primary/30' 
                    : 'bg-muted text-foreground hover:bg-foreground hover:text-white'
                }`}
              >
                Get Started
              </Link>
              
              <div className="flex-grow pt-8 border-t border-border/50">
                <p className="text-sm font-bold uppercase tracking-wider text-foreground mb-6">What's included</p>
                <ul className="space-y-4">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="mt-0.5 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-foreground font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
