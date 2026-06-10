import { motion } from 'motion/react';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { Download, FileText, Star, CheckCircle2, AlertTriangle, Lightbulb, ChevronRight } from 'lucide-react';
import Badge from '../../shared/components/Badge';
import Button from '../../shared/components/Button';
import { mockReport } from '../../shared/constants/mockData';

const priorityConfig = {
  high: { color: 'text-red-400 bg-red-500/10 border-red-500/20', label: 'High Priority' },
  medium: { color: 'text-orange-400 bg-orange-500/10 border-orange-500/20', label: 'Medium' },
  low: { color: 'text-blue-400 bg-blue-500/10 border-blue-500/20', label: 'Low' },
};

const recommendationConfig = {
  strong_hire: { color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30', label: 'Strong Hire' },
  hire: { color: 'bg-blue-500/20 text-blue-400 border-blue-500/30', label: 'Hire' },
  hold: { color: 'bg-orange-500/20 text-orange-400 border-orange-500/30', label: 'Hold' },
  no_hire: { color: 'bg-red-500/20 text-red-400 border-red-500/30', label: 'No Hire' },
};

export default function ReportPage() {
  const report = mockReport;
  const recConfig = recommendationConfig[report.recommendation];

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <FileText className="w-6 h-6 text-indigo-400" />
            <h1 className="text-2xl font-bold text-white">Candidate Report</h1>
          </div>
          <p className="text-gray-400 text-sm">
            <span className="text-white font-medium">{report.candidateName}</span> for{' '}
            <span className="text-indigo-400">{report.jobTitle}</span>
          </p>
          <p className="text-gray-500 text-xs mt-1">Generated {new Date(report.generatedAt).toLocaleDateString('en-US', { dateStyle: 'long' })}</p>
        </div>
        <div className="flex items-center gap-3">
          <span className={`px-4 py-2 rounded-xl text-sm font-bold border ${recConfig.color}`}>
            <Star className="w-4 h-4 inline mr-1" />{recConfig.label}
          </span>
          <Button variant="outline" size="sm" leftIcon={<Download className="w-4 h-4" />}>
            Export PDF
          </Button>
        </div>
      </motion.div>

      {/* Summary Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-r from-indigo-950/50 to-purple-950/50 border border-indigo-500/20 rounded-2xl p-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
            {report.candidateName.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-white">{report.candidateName}</h2>
            <p className="text-indigo-400">{report.jobTitle}</p>
          </div>
          <div className="flex items-center gap-8">
            <div className="text-center">
              <p className="text-4xl font-extrabold text-white">{report.overallScore}</p>
              <p className="text-gray-400 text-xs mt-1">Overall Score</p>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div className="text-center">
              <p className="text-4xl font-extrabold text-emerald-400">#{1}</p>
              <p className="text-gray-400 text-xs mt-1">Rank</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Radar Chart + Strengths/Weaknesses */}
      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <h3 className="text-white font-semibold mb-6">Skill Radar Analysis</h3>
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={report.skillDimensions}>
              <PolarGrid stroke="rgba(255,255,255,0.1)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 10 }} />
              <Radar name={report.candidateName} dataKey="score" stroke="#6366f1" fill="#6366f1" fillOpacity={0.3} strokeWidth={2} />
              <Tooltip contentStyle={{ backgroundColor: '#1a1f3a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12 }} labelStyle={{ color: '#fff' }} itemStyle={{ color: '#a5b4fc' }} />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>

        <div className="space-y-4">
          {/* Strengths */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-emerald-950/20 border border-emerald-500/20 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <h4 className="text-emerald-400 font-medium">Strengths</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {report.strengths.map((s, i) => (
                <span key={i} className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/20 leading-relaxed">{s}</span>
              ))}
            </div>
          </motion.div>

          {/* Weaknesses */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-orange-950/20 border border-orange-500/20 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-4 h-4 text-orange-400" />
              <h4 className="text-orange-400 font-medium">Areas for Development</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {report.weaknesses.map((w, i) => (
                <span key={i} className="text-xs px-2.5 py-1 rounded-full bg-orange-500/15 text-orange-300 border border-orange-500/20 leading-relaxed">{w}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Recommendations */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="bg-white/5 border border-white/10 rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <Lightbulb className="w-5 h-5 text-indigo-400" />
          <h3 className="text-white font-semibold">Detailed Recommendations</h3>
        </div>
        <div className="space-y-3">
          {report.recommendations.map((rec, i) => {
            const cfg = priorityConfig[rec.priority];
            return (
              <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-white/3 border border-white/8 hover:border-white/15 transition-colors">
                <span className={`text-xs px-2 py-1 rounded-lg border font-medium flex-shrink-0 ${cfg.color}`}>
                  {cfg.label}
                </span>
                <div className="flex items-start gap-2 flex-1">
                  <ChevronRight className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-300 text-sm">{rec.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
