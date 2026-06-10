import { useState } from 'react';
import { motion } from 'motion/react';
import { Brain, CheckCircle2, AlertTriangle, Star, ChevronDown, ChevronUp } from 'lucide-react';
import ProgressBar from '../../shared/components/ProgressBar';
import Badge from '../../shared/components/Badge';
import { mockCandidates } from '../../shared/constants/mockData';

function AnimatedGauge({ score }: { score: number }) {
  const r = 80;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 85 ? '#10b981' : score >= 70 ? '#6366f1' : '#f59e0b';

  return (
    <div className="relative flex items-center justify-center w-52 h-52">
      {/* Outer glow */}
      <div className="absolute inset-0 rounded-full" style={{ background: `radial-gradient(circle, ${color}15 0%, transparent 70%)` }} />
      <svg className="rotate-[-90deg]" width="208" height="208" viewBox="0 0 208 208">
        {/* Track */}
        <circle cx="104" cy="104" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="16" />
        {/* Progress */}
        <motion.circle
          cx="104" cy="104" r={r}
          fill="none" stroke={color} strokeWidth="16"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          style={{ filter: `drop-shadow(0 0 8px ${color})` }}
        />
        {/* Tick marks */}
        {[...Array(20)].map((_, i) => {
          const angle = (i / 20) * 360;
          const rad = (angle * Math.PI) / 180;
          const x1 = 104 + (r + 12) * Math.cos(rad);
          const y1 = 104 + (r + 12) * Math.sin(rad);
          const x2 = 104 + (r + 18) * Math.cos(rad);
          const y2 = 104 + (r + 18) * Math.sin(rad);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />;
        })}
      </svg>
      <div className="absolute flex flex-col items-center">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-5xl font-extrabold text-white"
        >{score}</motion.span>
        <span className="text-gray-400 text-sm">AI Score</span>
      </div>
    </div>
  );
}

function DimensionCard({ label, score, desc, delay }: { label: string; score: number; desc: string; delay: number }) {
  const color = score >= 85 ? 'from-emerald-500 to-teal-500' : score >= 70 ? 'from-indigo-500 to-blue-500' : 'from-orange-500 to-amber-500';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-white/5 border border-white/10 rounded-2xl p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-white font-medium">{label}</p>
          <p className="text-gray-400 text-xs mt-0.5">{desc}</p>
        </div>
        <span className={`text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r ${color}`}>{score}%</span>
      </div>
      <ProgressBar value={score} showValue={false} height="h-2" />
    </motion.div>
  );
}

function ComparisonRow({ requirement, candidateVal, match }: { requirement: string; candidateVal: string; match: boolean }) {
  return (
    <div className="flex items-center gap-4 py-3 border-b border-white/5 last:border-0">
      <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${match ? 'bg-emerald-500/20 text-emerald-400' : 'bg-orange-500/20 text-orange-400'}`}>
        {match ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
      </div>
      <span className="text-gray-400 text-sm flex-1">{requirement}</span>
      <span className={`text-sm font-medium ${match ? 'text-emerald-400' : 'text-orange-400'}`}>{candidateVal}</span>
    </div>
  );
}

export default function AIScreeningPage() {
  const candidate = mockCandidates[0];
  const ai = candidate.aiAnalysis!;
  const [expandRec, setExpandRec] = useState(false);

  return (
    <div className="space-y-6 max-w-5xl">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Brain className="w-6 h-6 text-indigo-400" />
            <h1 className="text-2xl font-bold text-white">AI Screening Report</h1>
          </div>
          <p className="text-gray-400 text-sm">Deep analysis for <span className="text-white font-medium">{candidate.name}</span> · {candidate.jobTitle}</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge color={ai.overallScore >= 85 ? 'green' : ai.overallScore >= 70 ? 'blue' : 'orange'} className="text-sm px-3 py-1">
            <Star className="w-3.5 h-3.5 mr-1 inline" />
            {ai.overallScore >= 85 ? 'Strong Hire' : ai.overallScore >= 70 ? 'Hire' : 'Review'}
          </Badge>
          <span className="text-xs text-gray-400">Rank #{ai.rank} of applicants</span>
        </div>
      </motion.div>

      {/* Main Score + Dimensions */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Score Gauge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-br from-indigo-950/50 to-purple-950/50 border border-indigo-500/20 rounded-2xl p-8 flex flex-col items-center"
        >
          <AnimatedGauge score={ai.overallScore} />
          <p className="text-gray-400 text-sm mt-4 text-center">Based on 4-dimensional AI analysis of skills, experience, education, and culture fit</p>
        </motion.div>

        {/* 4 Dimensions */}
        <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
          <DimensionCard label="Skill Match" score={ai.skillMatch} desc="Technical skills vs requirements" delay={0.1} />
          <DimensionCard label="Experience Match" score={ai.experienceMatch} desc="Years & quality of experience" delay={0.2} />
          <DimensionCard label="Education Match" score={ai.educationMatch} desc="Academic qualifications" delay={0.3} />
          <DimensionCard label="Culture Fit" score={ai.cultureFit} desc="Values & work style alignment" delay={0.4} />
        </div>
      </div>

      {/* AI Recommendations */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white/5 border border-white/10 rounded-2xl p-6">
        <div className="flex items-center justify-between cursor-pointer" onClick={() => setExpandRec(!expandRec)}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center">
              <Brain className="w-5 h-5 text-indigo-400" />
            </div>
            <h3 className="text-white font-semibold">AI Recommendations ({ai.recommendations.length})</h3>
          </div>
          {expandRec ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
        </div>
        {expandRec && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-5 space-y-3">
            {ai.recommendations.map((rec, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-indigo-600/10 border border-indigo-500/20">
                <span className="w-5 h-5 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">{i + 1}</span>
                <p className="text-gray-300 text-sm">{rec}</p>
              </div>
            ))}
          </motion.div>
        )}
      </motion.div>

      {/* Comparison View */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-white/5 border border-white/10 rounded-2xl p-6">
        <h3 className="text-white font-semibold mb-5">Candidate vs Job Requirements</h3>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="text-xs font-medium text-gray-400 uppercase tracking-wider">Requirement</div>
          <div className="text-xs font-medium text-gray-400 uppercase tracking-wider">Candidate</div>
        </div>
        <ComparisonRow requirement="5+ years frontend experience" candidateVal="7 years" match={true} />
        <ComparisonRow requirement="Expert-level React" candidateVal="97% proficiency" match={true} />
        <ComparisonRow requirement="TypeScript proficiency" candidateVal="93% proficiency" match={true} />
        <ComparisonRow requirement="GraphQL experience" candidateVal="Client-side only" match={false} />
        <ComparisonRow requirement="Testing (Jest/Cypress)" candidateVal="Jest expert, no Cypress" match={false} />
        <ComparisonRow requirement="Next.js experience" candidateVal="88% proficiency" match={true} />
      </motion.div>

      {/* Strengths & Risks */}
      <div className="grid md:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="bg-emerald-950/20 border border-emerald-500/20 rounded-2xl p-6">
          <h3 className="text-emerald-400 font-semibold mb-4 flex items-center gap-2"><CheckCircle2 className="w-4 h-4" />Key Strengths</h3>
          <ul className="space-y-2">
            {ai.strengths.map((s, i) => (
              <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                <span className="text-emerald-400 mt-0.5 flex-shrink-0">✓</span>{s}
              </li>
            ))}
          </ul>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="bg-red-950/20 border border-red-500/20 rounded-2xl p-6">
          <h3 className="text-red-400 font-semibold mb-4 flex items-center gap-2"><AlertTriangle className="w-4 h-4" />Risk Factors</h3>
          {ai.riskFactors.length === 0 ? (
            <p className="text-gray-400 text-sm">No significant risk factors identified.</p>
          ) : (
            <ul className="space-y-2">
              {ai.riskFactors.map((r, i) => (
                <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                  <span className="text-red-400 mt-0.5 flex-shrink-0">!</span>{r}
                </li>
              ))}
            </ul>
          )}
        </motion.div>
      </div>
    </div>
  );
}
