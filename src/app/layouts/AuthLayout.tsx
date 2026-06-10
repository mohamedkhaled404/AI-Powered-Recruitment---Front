import { Outlet } from 'react-router';
import { Sparkles, Brain, Shield, Zap } from 'lucide-react';
import { motion } from 'motion/react';

const features = [
  { icon: Brain, text: '94% candidate match accuracy' },
  { icon: Zap, text: '3x faster hiring process' },
  { icon: Shield, text: 'Enterprise-grade security' },
];

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-[#0a0b1a] flex">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col w-1/2 bg-gradient-to-br from-indigo-900/80 via-purple-900/60 to-[#0a0b1a] relative overflow-hidden p-12">
        {/* Background orbs */}
        <div className="absolute top-20 left-20 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3 mb-auto">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-white">TalentAI</span>
        </div>

        <div className="relative z-10 flex-1 flex flex-col justify-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-white mb-4 leading-tight"
          >
            Hire smarter with{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
              AI-powered
            </span>{' '}
            recruiting
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-gray-400 text-lg mb-10"
          >
            Join 500+ companies using TalentAI to find the best candidates faster.
          </motion.p>

          <div className="space-y-4 mb-12">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-lg bg-indigo-600/30 border border-indigo-500/30 flex items-center justify-center">
                  <f.icon className="w-4 h-4 text-indigo-400" />
                </div>
                <span className="text-gray-300 text-sm">{f.text}</span>
              </motion.div>
            ))}
          </div>

          {/* Testimonial */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6"
          >
            <p className="text-gray-300 text-sm italic mb-4">
              "TalentAI reduced our time-to-hire by 65% and significantly improved candidate quality. The AI matching is remarkably accurate."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white text-sm font-bold">
                MR
              </div>
              <div>
                <p className="text-white text-sm font-medium">Michael Rodriguez</p>
                <p className="text-gray-400 text-xs">Head of Talent, Acme Corp</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
