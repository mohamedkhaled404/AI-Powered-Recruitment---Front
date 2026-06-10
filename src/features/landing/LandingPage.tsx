import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  Brain, Zap, Star, Users, FileText, MessageSquare, TrendingUp,
  ArrowRight, Check, ChevronRight, Sparkles, Target, Shield,
  BarChart3, Clock, Globe, Code2, Bot, Database, Cpu
} from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
};

// Navbar
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0a0b1a]/90 backdrop-blur-xl border-b border-white/10 shadow-xl shadow-black/20' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-white text-xl">TalentAI</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {['Features', 'How It Works', 'Technology', 'Pricing'].map(link => (
            <a key={link} href={`#${link.toLowerCase().replace(/ /g, '-')}`} className="text-sm text-gray-400 hover:text-white transition-colors">
              {link}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link to="/login" className="text-sm text-gray-300 hover:text-white transition-colors px-4 py-2">
            Login
          </Link>
          <Link to="/register" className="text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-indigo-500/25">
            Get Started
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}

// Hero
function HeroSection() {
  const floatingStats = [
    { label: 'Match Accuracy', value: '94%', color: 'from-indigo-500 to-purple-500', delay: 0 },
    { label: 'Faster Hiring', value: '3x', color: 'from-cyan-500 to-blue-500', delay: 0.3 },
    { label: 'Companies', value: '500+', color: 'from-emerald-500 to-teal-500', delay: 0.6 },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-indigo-600/15 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/5 rounded-full blur-3xl" />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: 'linear-gradient(rgba(99,102,241,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.2) 1px, transparent 1px)',
        backgroundSize: '50px 50px',
      }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 text-sm mb-8"
        >
          <Sparkles className="w-4 h-4" />
          AI-Powered Recruitment Platform
          <ChevronRight className="w-3 h-3" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight"
        >
          Hire Smarter with{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400">
            AI-Powered
          </span>
          <br />
          Screening
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed"
        >
          Stop wasting hours reviewing unqualified resumes. TalentAI analyzes, ranks, and screens candidates automatically — letting your team focus only on the best matches.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
        >
          <Link to="/register" className="flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-lg transition-all shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-105">
            Start Free Trial
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link to="/dashboard" className="flex items-center gap-2 px-8 py-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-lg transition-all">
            View Demo
          </Link>
        </motion.div>

        {/* Floating stat cards */}
        <div className="flex flex-wrap justify-center gap-4">
          {floatingStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 + stat.delay }}
              whileHover={{ y: -8, scale: 1.05 }}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-8 py-5 flex flex-col items-center gap-1 cursor-default"
            >
              <span className={`text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r ${stat.color}`}>
                {stat.value}
              </span>
              <span className="text-sm text-gray-300">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Problem Statement
function ProblemSection() {
  const oldWay = [
    'Spend hours manually reviewing hundreds of CVs',
    'Miss qualified candidates due to keyword bias',
    'Inconsistent screening standards across recruiters',
    'No data-driven insights on candidate quality',
    'Slow 6-8 week time-to-hire average',
  ];

  const newWay = [
    'AI analyzes all CVs in seconds with 94% accuracy',
    'Holistic scoring beyond just keywords',
    'Consistent, unbiased screening every time',
    'Rich analytics and match score breakdowns',
    'Cut time-to-hire to under 2 weeks',
  ];

  return (
    <section className="py-24 relative" id="how-it-works">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div {...fadeIn} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            The Old Way vs{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
              The AI Way
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">See how TalentAI transforms every step of your recruitment process</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Old Way */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-red-950/20 border border-red-500/20 rounded-2xl p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-red-500/20 border border-red-500/30 flex items-center justify-center">
                <Clock className="w-5 h-5 text-red-400" />
              </div>
              <h3 className="text-xl font-bold text-red-400">Traditional Recruiting</h3>
            </div>
            <ul className="space-y-3">
              {oldWay.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
                  <span className="w-5 h-5 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center flex-shrink-0 mt-0.5 text-red-400 text-xs">✕</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* New Way */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-emerald-950/20 border border-emerald-500/20 rounded-2xl p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
                <Brain className="w-5 h-5 text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-emerald-400">TalentAI Approach</h3>
            </div>
            <ul className="space-y-3">
              {newWay.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center flex-shrink-0 mt-0.5 text-emerald-400 text-xs">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Features
function FeaturesSection() {
  const features = [
    { icon: FileText, title: 'AI CV Analysis', desc: 'Deep semantic analysis of resumes beyond keyword matching. Understands context, experience quality, and career trajectory.', color: 'from-indigo-500 to-blue-500', badge: 'Core Feature' },
    { icon: Target, title: 'Smart Screening', desc: 'Automatically filters candidates based on job requirements with configurable thresholds and custom criteria.', color: 'from-purple-500 to-pink-500', badge: 'Automated' },
    { icon: TrendingUp, title: 'Candidate Ranking', desc: 'Rank all applicants by multi-dimensional match scores. Instantly see who best fits your role and culture.', color: 'from-cyan-500 to-blue-500', badge: 'AI-Powered' },
    { icon: Code2, title: 'Technical Assessments', desc: 'Integrated coding tests, system design challenges, and technical screenings with automated scoring.', color: 'from-emerald-500 to-teal-500', badge: 'Built-in' },
    { icon: BarChart3, title: 'Detailed Reports', desc: 'Comprehensive candidate reports with strengths, weaknesses, recommendations, and risk factors.', color: 'from-orange-500 to-amber-500', badge: 'Insights' },
    { icon: Users, title: 'Team Collaboration', desc: 'Share candidate profiles, leave feedback, and make hiring decisions together with your entire team.', color: 'from-rose-500 to-pink-500', badge: 'Collaboration' },
  ];

  return (
    <section className="py-24 relative" id="features">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/20 to-transparent" />
      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div {...fadeIn} className="text-center mb-16">
          <span className="text-indigo-400 text-sm font-medium tracking-wider uppercase mb-3 block">Features</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Everything you need to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">hire smarter</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A complete AI-powered toolkit for modern recruitment teams
          </p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              variants={fadeIn}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-indigo-500/30 transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                  <f.icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-xs text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-2.5 py-0.5">{f.badge}</span>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Workflow
function WorkflowSection() {
  const steps = [
    { num: '01', title: 'Post Your Job', desc: 'Create a detailed job posting with required skills, experience levels, and custom screening criteria.', icon: FileText },
    { num: '02', title: 'Receive Applications', desc: 'Candidates apply and upload their CVs. Our AI immediately begins analyzing each application.', icon: Users },
    { num: '03', title: 'AI Screening', desc: 'Our AI scores each candidate across multiple dimensions: skills, experience, education, and culture fit.', icon: Brain },
    { num: '04', title: 'Send Assessments', desc: 'Automatically invite top candidates to complete technical assessments and coding challenges.', icon: Code2 },
    { num: '05', title: 'Review & Decide', desc: 'Review ranked candidates with detailed AI reports and make data-driven hiring decisions confidently.', icon: Check },
  ];

  return (
    <section className="py-24" id="how-it-works">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div {...fadeIn} className="text-center mb-16">
          <span className="text-purple-400 text-sm font-medium tracking-wider uppercase mb-3 block">Workflow</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">How it works</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">From job posting to hire in 5 simple steps</p>
        </motion.div>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-12 left-1/2 -translate-x-1/2 w-px h-[calc(100%-6rem)] bg-gradient-to-b from-indigo-500/50 via-purple-500/50 to-transparent" />

          <div className="space-y-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`flex items-center gap-8 ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className={`flex-1 ${i % 2 !== 0 ? 'lg:text-right' : ''}`}>
                  <div className={`bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-indigo-500/30 transition-all inline-block max-w-md ${i % 2 !== 0 ? 'ml-auto' : ''}`}>
                    <div className={`flex items-center gap-3 mb-3 ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                        <step.icon className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-indigo-400 font-mono text-sm font-bold">{step.num}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
                <div className="hidden lg:flex w-6 h-6 rounded-full bg-indigo-600 border-4 border-[#0a0b1a] flex-shrink-0 z-10 relative" />
                <div className="flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Tech Stack
function TechSection() {
  const technologies = [
    { name: 'GPT-4o', desc: 'CV Analysis', icon: Bot, color: 'text-green-400' },
    { name: 'BERT', desc: 'NLP Matching', icon: Brain, color: 'text-blue-400' },
    { name: 'Vector DB', desc: 'Semantic Search', icon: Database, color: 'text-purple-400' },
    { name: 'LangChain', desc: 'AI Orchestration', icon: Cpu, color: 'text-orange-400' },
    { name: 'MLflow', desc: 'Model Tracking', icon: TrendingUp, color: 'text-cyan-400' },
    { name: 'AWS', desc: 'Cloud Scale', icon: Globe, color: 'text-yellow-400' },
  ];

  return (
    <section className="py-24 relative" id="technology">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/15 to-transparent" />
      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div {...fadeIn} className="text-center mb-16">
          <span className="text-cyan-400 text-sm font-medium tracking-wider uppercase mb-3 block">Technology</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Built on cutting-edge AI</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">Powered by the latest advancements in large language models and machine learning</p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {technologies.map((tech) => (
            <motion.div
              key={tech.name}
              variants={fadeIn}
              whileHover={{ y: -6, scale: 1.05 }}
              className="flex flex-col items-center gap-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5 hover:border-indigo-500/30 transition-all text-center"
            >
              <tech.icon className={`w-8 h-8 ${tech.color}`} />
              <div>
                <p className="text-white font-semibold text-sm">{tech.name}</p>
                <p className="text-gray-400 text-xs">{tech.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Pricing
function PricingSection() {
  const plans = [
    {
      name: 'Starter',
      price: 49,
      desc: 'Perfect for small teams getting started',
      features: ['Up to 5 active jobs', '50 AI candidate analyses/mo', 'Basic screening automation', 'Email support'],
      color: 'border-white/10',
      badge: null,
    },
    {
      name: 'Professional',
      price: 149,
      desc: 'For growing teams with serious hiring needs',
      features: ['Unlimited active jobs', '500 AI candidate analyses/mo', 'Advanced screening & ranking', 'Technical assessments', 'Priority support', 'Team collaboration'],
      color: 'border-indigo-500/50',
      badge: 'Most Popular',
    },
    {
      name: 'Enterprise',
      price: 399,
      desc: 'For large organizations and high-volume hiring',
      features: ['Everything in Professional', 'Unlimited analyses', 'Custom AI model fine-tuning', 'ATS integrations', 'Dedicated account manager', 'SLA guarantee'],
      color: 'border-purple-500/30',
      badge: null,
    },
  ];

  return (
    <section className="py-24" id="pricing">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div {...fadeIn} className="text-center mb-16">
          <span className="text-indigo-400 text-sm font-medium tracking-wider uppercase mb-3 block">Pricing</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Simple, transparent pricing</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">No hidden fees. Cancel anytime.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative bg-white/5 backdrop-blur-sm border ${plan.color} rounded-2xl p-8 ${plan.badge ? 'ring-1 ring-indigo-500/50' : ''}`}
            >
              {plan.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-semibold px-4 py-1 rounded-full">
                  {plan.badge}
                </span>
              )}
              <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
              <p className="text-gray-400 text-sm mb-6">{plan.desc}</p>
              <div className="flex items-end gap-1 mb-8">
                <span className="text-4xl font-extrabold text-white">${plan.price}</span>
                <span className="text-gray-400 mb-1">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-gray-300">
                    <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                to="/register"
                className={`block text-center px-6 py-3 rounded-xl font-semibold text-sm transition-all ${
                  plan.badge
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-500/25'
                    : 'bg-white/10 hover:bg-white/15 text-white border border-white/20'
                }`}
              >
                Get Started
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Roadmap
function RoadmapSection() {
  const items = [
    { quarter: 'Q1 2025', title: 'Video Interview AI', desc: 'Automated video interview scoring and analysis.', status: 'completed' },
    { quarter: 'Q2 2025', title: 'ATS Integrations', desc: 'Native integrations with Greenhouse, Lever, Workday.', status: 'in-progress' },
    { quarter: 'Q3 2025', title: 'Bias Detection', desc: 'Advanced bias detection and fairness scoring.', status: 'planned' },
    { quarter: 'Q4 2025', title: 'Predictive Analytics', desc: 'Predict candidate success with historical performance data.', status: 'planned' },
  ];

  const statusColors: Record<string, string> = {
    completed: 'bg-emerald-500',
    'in-progress': 'bg-indigo-500',
    planned: 'bg-gray-500',
  };

  return (
    <section className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div {...fadeIn} className="text-center mb-16">
          <span className="text-purple-400 text-sm font-medium tracking-wider uppercase mb-3 block">Roadmap</span>
          <h2 className="text-4xl font-bold text-white mb-4">What's coming next</h2>
          <p className="text-gray-400 text-lg">We're constantly improving TalentAI with new AI capabilities</p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/50 to-transparent" />
          <div className="space-y-8">
            {items.map((item, i) => (
              <motion.div
                key={item.quarter}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex gap-6 pl-4"
              >
                <div className="relative flex-shrink-0">
                  <div className={`w-8 h-8 rounded-full ${statusColors[item.status]} flex items-center justify-center`}>
                    {item.status === 'completed' && <Check className="w-4 h-4 text-white" />}
                    {item.status === 'in-progress' && <div className="w-2 h-2 bg-white rounded-full animate-pulse" />}
                    {item.status === 'planned' && <div className="w-2 h-2 bg-gray-300 rounded-full" />}
                  </div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-5 flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-xs text-indigo-400 font-mono font-bold">{item.quarter}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${
                      item.status === 'completed' ? 'bg-emerald-500/20 text-emerald-400' :
                      item.status === 'in-progress' ? 'bg-indigo-500/20 text-indigo-400' :
                      'bg-gray-500/20 text-gray-400'
                    }`}>{item.status.replace('-', ' ')}</span>
                  </div>
                  <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// CTA Footer
function CTASection() {
  const [email, setEmail] = useState('');

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/40 via-purple-900/30 to-[#0a0b1a]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-600/20 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 text-sm mb-8">
            <Sparkles className="w-4 h-4" />
            Join 500+ companies hiring smarter
          </div>
          <h2 className="text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
            Start hiring smarter{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">today</span>
          </h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Get your first 30 days free. No credit card required.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your work email"
              className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            />
            <Link
              to="/register"
              className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold transition-all shadow-lg shadow-indigo-500/30 whitespace-nowrap"
            >
              Get Started Free
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <p className="text-gray-500 text-sm mt-4">No spam, ever. Unsubscribe at any time.</p>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 mt-24 pt-8 border-t border-white/10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Sparkles className="w-3 h-3 text-white" />
            </div>
            <span className="font-bold text-white">TalentAI</span>
          </div>
          <p className="text-gray-500 text-sm">© 2025 TalentAI, Inc. All rights reserved.</p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Contact'].map(link => (
              <a key={link} href="#" className="text-gray-500 hover:text-white text-sm transition-colors">{link}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function LandingPage() {
  return (
    <div className="bg-[#0a0b1a] text-white">
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <FeaturesSection />
      <WorkflowSection />
      <TechSection />
      <PricingSection />
      <RoadmapSection />
      <CTASection />
    </div>
  );
}
