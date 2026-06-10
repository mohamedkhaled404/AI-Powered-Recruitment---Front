import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ArrowLeft, MapPin, Briefcase, DollarSign, Users, Calendar, Star } from 'lucide-react';
import Badge, { getStatusColor, formatStatus } from '../../shared/components/Badge';
import Button from '../../shared/components/Button';
import ProgressBar from '../../shared/components/ProgressBar';
import { mockJobs, mockCandidates } from '../../shared/constants/mockData';

const TABS = ['Overview', 'Candidates', 'Analytics'];

const scoreDistribution = [
  { range: '90-100', count: 8 },
  { range: '80-89', count: 14 },
  { range: '70-79', count: 18 },
  { range: '60-69', count: 12 },
  { range: 'Below 60', count: 6 },
];

export default function JobDetailPage() {
  const { id } = useParams();
  const [tab, setTab] = useState('Overview');

  const job = mockJobs.find(j => j.id === id) || mockJobs[0];
  const candidates = mockCandidates.filter(c => c.jobId === job.id);

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <Link to="/dashboard/jobs" className="flex items-center gap-2 text-gray-400 hover:text-white text-sm mb-4 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Jobs
        </Link>
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold text-white">{job.title}</h1>
              <Badge color={getStatusColor(job.status)} dot>{formatStatus(job.status)}</Badge>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-gray-400">
              <span className="flex items-center gap-1.5"><Briefcase className="w-3.5 h-3.5" />{job.department}</span>
              <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{job.location}</span>
              <span className="flex items-center gap-1.5"><DollarSign className="w-3.5 h-3.5" />${job.salaryMin.toLocaleString()} – ${job.salaryMax.toLocaleString()}</span>
              <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5" />{job.candidatesCount} candidates</span>
              <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />Posted {job.postedDate}</span>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm">Edit Job</Button>
            <Button size="sm">
              <Link to="/dashboard/candidates">View All Candidates</Link>
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-1 bg-white/5 rounded-xl p-1 w-fit border border-white/10">
        {TABS.map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${tab === t ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        {tab === 'Overview' && (
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <h3 className="text-white font-semibold mb-4">Job Description</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{job.description}</p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <h3 className="text-white font-semibold mb-4">Requirements</h3>
                <ul className="space-y-2">
                  {job.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                      <span className="w-5 h-5 rounded-full bg-indigo-500/20 flex items-center justify-center flex-shrink-0 mt-0.5 text-indigo-400 text-xs">✓</span>
                      {req}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                <h4 className="text-white font-medium mb-4">Required Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map(skill => (
                    <span key={skill} className="text-xs px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">{skill}</span>
                  ))}
                </div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                <h4 className="text-white font-medium mb-4">Job Details</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between"><span className="text-gray-400">Type</span><span className="text-white capitalize">{job.type}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Level</span><span className="text-white capitalize">{job.level}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Manager</span><span className="text-white">{job.hiringManager}</span></div>
                  {job.closingDate && <div className="flex justify-between"><span className="text-gray-400">Closes</span><span className="text-white">{job.closingDate}</span></div>}
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'Candidates' && (
          <div className="space-y-4">
            {candidates.length === 0 ? (
              <div className="text-center py-16 text-gray-400">No candidates for this job yet.</div>
            ) : (
              candidates.map((c) => (
                <Link key={c.id} to={`/dashboard/candidates/${c.id}`} className="flex items-center justify-between bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-indigo-500/30 transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold">
                      {c.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-white font-medium group-hover:text-indigo-400 transition-colors">{c.name}</p>
                      <p className="text-gray-400 text-sm">{c.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="hidden sm:flex items-center gap-1.5">
                      <Star className="w-4 h-4 text-yellow-400" />
                      <span className="text-white font-bold">{c.matchScore}%</span>
                    </div>
                    <Badge color={getStatusColor(c.status)} dot>{formatStatus(c.status)}</Badge>
                  </div>
                </Link>
              ))
            )}
          </div>
        )}

        {tab === 'Analytics' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h3 className="text-white font-semibold mb-6">Match Score Distribution</h3>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={scoreDistribution}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="range" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: '#1a1f3a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12 }} labelStyle={{ color: '#fff' }} itemStyle={{ color: '#a5b4fc' }} />
                  <Bar dataKey="count" name="Candidates" fill="#6366f1" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h3 className="text-white font-semibold mb-6">Pipeline Summary</h3>
              <div className="space-y-4">
                {[
                  { label: 'New Applications', value: 18, pct: 38 },
                  { label: 'In Screening', value: 14, pct: 30 },
                  { label: 'In Interview', value: 9, pct: 19 },
                  { label: 'Offer Stage', value: 4, pct: 9 },
                  { label: 'Hired', value: 2, pct: 4 },
                ].map(item => (
                  <div key={item.label} className="flex items-center gap-3">
                    <span className="text-sm text-gray-300 w-36 flex-shrink-0">{item.label}</span>
                    <div className="flex-1">
                      <ProgressBar value={item.pct} showValue={false} height="h-1.5" />
                    </div>
                    <span className="text-sm font-medium text-white w-6 text-right">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
