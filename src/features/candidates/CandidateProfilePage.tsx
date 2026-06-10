import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { motion } from 'motion/react';
import { ArrowLeft, Mail, Phone, MapPin, Linkedin, Github, Star, Calendar, Building2, GraduationCap, AlertTriangle, CheckCircle2, Lightbulb } from 'lucide-react';
import Badge, { getStatusColor, formatStatus } from '../../shared/components/Badge';
import ProgressBar from '../../shared/components/ProgressBar';
import { mockCandidates, mockAssessments } from '../../shared/constants/mockData';

const TABS = ['Overview', 'Experience', 'AI Analysis', 'Assessment Results', 'Feedback Report'];

function ScoreGauge({ score }: { score: number }) {
  const r = 52;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 85 ? '#10b981' : score >= 70 ? '#6366f1' : score >= 55 ? '#f59e0b' : '#ef4444';

  return (
    <div className="relative flex items-center justify-center w-36 h-36">
      <svg className="rotate-[-90deg]" width="144" height="144" viewBox="0 0 144 144">
        <circle cx="72" cy="72" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="12" />
        <motion.circle
          cx="72" cy="72" r={r}
          fill="none" stroke={color} strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-3xl font-extrabold text-white">{score}</span>
        <span className="text-xs text-gray-400">/ 100</span>
      </div>
    </div>
  );
}

export default function CandidateProfilePage() {
  const { id } = useParams();
  const [tab, setTab] = useState('Overview');

  const candidate = mockCandidates.find(c => c.id === id) || mockCandidates[0];
  const ai = candidate.aiAnalysis;

  const assessmentResults = [
    { name: 'React & TypeScript Fundamentals', score: 78, maxScore: 100, timeTaken: 82, status: 'passed' as const, date: '2024-11-28' },
    { name: 'System Design Interview', score: 85, maxScore: 100, timeTaken: 58, status: 'passed' as const, date: '2024-11-29' },
  ];

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Back */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <Link to="/dashboard/candidates" className="flex items-center gap-2 text-gray-400 hover:text-white text-sm mb-4 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Candidates
        </Link>

        {/* Profile Header */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-start gap-5">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
              {candidate.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h1 className="text-2xl font-bold text-white">{candidate.name}</h1>
                <Badge color={getStatusColor(candidate.status)} dot>{formatStatus(candidate.status)}</Badge>
              </div>
              <p className="text-indigo-400 font-medium mb-3">{candidate.jobTitle}</p>
              <p className="text-gray-400 text-sm leading-relaxed max-w-2xl">{candidate.summary}</p>
              <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-400">
                <a href={`mailto:${candidate.email}`} className="flex items-center gap-1.5 hover:text-white transition-colors"><Mail className="w-3.5 h-3.5" />{candidate.email}</a>
                <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" />{candidate.phone}</span>
                <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{candidate.location}</span>
                {candidate.linkedinUrl && <a href={candidate.linkedinUrl} className="flex items-center gap-1.5 hover:text-white transition-colors"><Linkedin className="w-3.5 h-3.5" />LinkedIn</a>}
                {candidate.githubUrl && <a href={candidate.githubUrl} className="flex items-center gap-1.5 hover:text-white transition-colors"><Github className="w-3.5 h-3.5" />GitHub</a>}
              </div>
            </div>
            <div className="flex flex-col items-center">
              <ScoreGauge score={candidate.matchScore} />
              <p className="text-xs text-gray-400 mt-1">Overall Match</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-1 bg-white/5 rounded-xl p-1 border border-white/10 overflow-x-auto">
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${tab === t ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white'}`}
          >{t}</button>
        ))}
      </div>

      <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        {/* OVERVIEW */}
        {tab === 'Overview' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h3 className="text-white font-semibold mb-5">Skills</h3>
              <div className="space-y-4">
                {candidate.skills.map(skill => (
                  <ProgressBar key={skill.name} label={skill.name} value={skill.proficiency} />
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                <h4 className="text-white font-medium mb-3">Education</h4>
                {candidate.education.map((edu, i) => (
                  <div key={i} className="flex gap-3">
                    <GraduationCap className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white text-sm font-medium">{edu.institution}</p>
                      <p className="text-gray-400 text-xs">{edu.degree} in {edu.field}</p>
                      <p className="text-gray-500 text-xs">{edu.startYear} – {edu.endYear || 'Present'}{edu.gpa ? ` · GPA ${edu.gpa}` : ''}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                <h4 className="text-white font-medium mb-3">Applied For</h4>
                <p className="text-indigo-400 font-medium">{candidate.jobTitle}</p>
                <p className="text-gray-400 text-xs mt-1">Applied {candidate.appliedDate}</p>
              </div>
            </div>
          </div>
        )}

        {/* EXPERIENCE */}
        {tab === 'Experience' && (
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-white/10" />
            <div className="space-y-6">
              {candidate.experience.map((exp, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="flex gap-6">
                  <div className="flex-shrink-0 relative">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center z-10 relative">
                      <Building2 className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl p-5 mb-0">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <div>
                        <h3 className="text-white font-semibold">{exp.title}</h3>
                        <p className="text-indigo-400 text-sm">{exp.company}</p>
                      </div>
                      <div className="text-right text-xs text-gray-400">
                        <div className="flex items-center gap-1"><Calendar className="w-3 h-3" />{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</div>
                        <div className="flex items-center gap-1 mt-1"><MapPin className="w-3 h-3" />{exp.location}</div>
                      </div>
                    </div>
                    {exp.current && <span className="inline-block text-xs px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 mb-2">Current</span>}
                    <p className="text-gray-300 text-sm leading-relaxed">{exp.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* AI ANALYSIS */}
        {tab === 'AI Analysis' && ai && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col items-center">
              <h3 className="text-white font-semibold mb-6 self-start">AI Match Score</h3>
              <ScoreGauge score={ai.overallScore} />
              <p className="text-gray-400 text-sm mt-3">Overall Recommendation Score</p>
              <div className="mt-6 w-full space-y-3">
                {[
                  { label: 'Skill Match', value: ai.skillMatch },
                  { label: 'Experience Match', value: ai.experienceMatch },
                  { label: 'Education Match', value: ai.educationMatch },
                  { label: 'Culture Fit', value: ai.cultureFit },
                ].map(d => (
                  <ProgressBar key={d.label} label={d.label} value={d.value} />
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-emerald-950/30 border border-emerald-500/20 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-3"><CheckCircle2 className="w-4 h-4 text-emerald-400" /><h4 className="text-emerald-400 font-medium">Strengths</h4></div>
                <ul className="space-y-2">
                  {ai.strengths.map((s, i) => (
                    <li key={i} className="text-gray-300 text-sm flex items-start gap-2">
                      <span className="text-emerald-400 flex-shrink-0 mt-0.5">✓</span>{s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-orange-950/30 border border-orange-500/20 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-3"><AlertTriangle className="w-4 h-4 text-orange-400" /><h4 className="text-orange-400 font-medium">Areas for Review</h4></div>
                <ul className="space-y-2">
                  {ai.weaknesses.map((w, i) => (
                    <li key={i} className="text-gray-300 text-sm flex items-start gap-2">
                      <span className="text-orange-400 flex-shrink-0 mt-0.5">!</span>{w}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-indigo-950/30 border border-indigo-500/20 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-3"><Lightbulb className="w-4 h-4 text-indigo-400" /><h4 className="text-indigo-400 font-medium">AI Recommendations</h4></div>
                <ul className="space-y-2">
                  {ai.recommendations.map((r, i) => (
                    <li key={i} className="text-gray-300 text-sm flex items-start gap-2">
                      <span className="text-indigo-400 flex-shrink-0 mt-0.5">→</span>{r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* ASSESSMENT RESULTS */}
        {tab === 'Assessment Results' && (
          <div className="space-y-4">
            {assessmentResults.map((result, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
              >
                <div>
                  <p className="text-white font-medium mb-1">{result.name}</p>
                  <p className="text-gray-400 text-xs">Completed {result.date} · {result.timeTaken} min</p>
                </div>
                <div className="flex items-center gap-4">
                  <div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400" />
                      <span className="text-2xl font-bold text-white">{result.score}</span>
                      <span className="text-gray-400">/{result.maxScore}</span>
                    </div>
                    <div className="mt-1"><ProgressBar value={result.score} showValue={false} height="h-1.5" /></div>
                  </div>
                  <Badge color={result.status === 'passed' ? 'green' : 'red'}>{result.status}</Badge>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* FEEDBACK REPORT */}
        {tab === 'Feedback Report' && ai && (
          <div className="space-y-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h3 className="text-white font-semibold mb-4">Overall Assessment</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                {candidate.name} is a {ai.overallScore >= 85 ? 'strong' : ai.overallScore >= 70 ? 'solid' : 'potential'} candidate for the {candidate.jobTitle} position.
                With an overall match score of {ai.overallScore}%, they demonstrate {ai.skillMatch >= 85 ? 'excellent' : 'good'} technical alignment with the role requirements.
                Their background at reputable organizations and the depth of their experience make them {ai.overallScore >= 85 ? 'a top priority for advancement' : 'worth considering in the pipeline'}.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-emerald-950/20 border border-emerald-500/20 rounded-2xl p-5">
                <h4 className="text-emerald-400 font-medium mb-3">Key Strengths</h4>
                <div className="flex flex-wrap gap-2">
                  {ai.strengths.map((s, i) => (
                    <span key={i} className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/20">{s}</span>
                  ))}
                </div>
              </div>
              <div className="bg-orange-950/20 border border-orange-500/20 rounded-2xl p-5">
                <h4 className="text-orange-400 font-medium mb-3">Development Areas</h4>
                <div className="flex flex-wrap gap-2">
                  {ai.weaknesses.map((w, i) => (
                    <span key={i} className="text-xs px-2.5 py-1 rounded-full bg-orange-500/15 text-orange-300 border border-orange-500/20">{w}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h4 className="text-white font-medium mb-4">Final Recommendation</h4>
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold ${
                ai.overallScore >= 85 ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                ai.overallScore >= 70 ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30' :
                'bg-orange-500/20 text-orange-400 border border-orange-500/30'
              }`}>
                <Star className="w-4 h-4" />
                {ai.overallScore >= 85 ? 'Strong Hire' : ai.overallScore >= 70 ? 'Hire' : 'Hold for Review'}
              </div>
              <p className="text-gray-400 text-sm mt-3">Ranked #{ai.rank} among candidates for this position.</p>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
