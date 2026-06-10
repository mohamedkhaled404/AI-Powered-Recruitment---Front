import { motion } from 'motion/react';
import { Link } from 'react-router';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts';
import { Briefcase, Users, Star, ClipboardList, ArrowRight, TrendingUp } from 'lucide-react';
import StatCard from '../../shared/components/StatCard';
import Badge, { getStatusColor, formatStatus } from '../../shared/components/Badge';
import { mockDashboardStats, applicationsOverTimeData, hiringFunnelData, mockCandidates } from '../../shared/constants/mockData';

const recentApplications = mockCandidates.slice(0, 6);
const topCandidates = [...mockCandidates].sort((a, b) => b.matchScore - a.matchScore).slice(0, 4);

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#1a1f3a] border border-white/10 rounded-xl p-3 shadow-xl">
        <p className="text-white text-sm font-medium mb-2">{label}</p>
        {payload.map((entry: any, i: number) => (
          <p key={i} className="text-xs" style={{ color: entry.color }}>
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function DashboardPage() {
  const stats = mockDashboardStats;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white">Welcome back, Sarah 👋</h1>
        <p className="text-gray-400 text-sm mt-1">Here's what's happening with your hiring pipeline today.</p>
      </motion.div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          index={0}
          title="Total Jobs"
          value={stats.totalJobs}
          subtitle={`${stats.activeJobs} active`}
          icon={<Briefcase className="w-5 h-5" />}
          trend={{ value: 12, label: 'vs last month' }}
          gradient="from-indigo-600 to-blue-600"
        />
        <StatCard
          index={1}
          title="Total Candidates"
          value={stats.totalCandidates}
          subtitle={`+${stats.newCandidatesThisWeek} this week`}
          icon={<Users className="w-5 h-5" />}
          trend={{ value: 23, label: 'vs last month' }}
          gradient="from-purple-600 to-pink-600"
        />
        <StatCard
          index={2}
          title="Avg Match Score"
          value={`${stats.avgMatchScore}%`}
          subtitle="across all candidates"
          icon={<Star className="w-5 h-5" />}
          trend={{ value: 5, label: 'vs last month' }}
          gradient="from-emerald-600 to-teal-600"
        />
        <StatCard
          index={3}
          title="Active Assessments"
          value={stats.activeAssessments}
          subtitle={`${stats.offerAcceptanceRate}% acceptance rate`}
          icon={<ClipboardList className="w-5 h-5" />}
          trend={{ value: -2, label: 'vs last month' }}
          gradient="from-orange-600 to-amber-600"
        />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Applications Over Time */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-white font-semibold">Applications Over Time</h3>
              <p className="text-gray-400 text-xs mt-1">Last 6 months</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5"><div className="w-3 h-0.5 bg-indigo-400 rounded" /><span className="text-gray-400">Applications</span></div>
              <div className="flex items-center gap-1.5"><div className="w-3 h-0.5 bg-emerald-400 rounded" /><span className="text-gray-400">Hired</span></div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={applicationsOverTimeData}>
              <defs>
                <linearGradient id="appGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="hireGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="applications" name="Applications" stroke="#6366f1" strokeWidth={2} fill="url(#appGrad)" />
              <Area type="monotone" dataKey="hired" name="Hired" stroke="#10b981" strokeWidth={2} fill="url(#hireGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Hiring Funnel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/5 border border-white/10 rounded-2xl p-6"
        >
          <div className="mb-6">
            <h3 className="text-white font-semibold">Hiring Funnel</h3>
            <p className="text-gray-400 text-xs mt-1">Current pipeline</p>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={hiringFunnelData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
              <XAxis type="number" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis dataKey="stage" type="category" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} width={70} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" name="Candidates" fill="#6366f1" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Bottom Section */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Applications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-2 bg-white/5 border border-white/10 rounded-2xl overflow-hidden"
        >
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <h3 className="text-white font-semibold">Recent Applications</h3>
            <Link to="/dashboard/candidates" className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors">
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="divide-y divide-white/5">
            {recentApplications.map((c) => (
              <div key={c.id} className="flex items-center justify-between px-6 py-3.5 hover:bg-white/3 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {c.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{c.name}</p>
                    <p className="text-xs text-gray-400">{c.jobTitle}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="hidden sm:block text-right">
                    <p className="text-sm font-semibold text-white">{c.matchScore}%</p>
                    <p className="text-xs text-gray-500">match</p>
                  </div>
                  <Badge color={getStatusColor(c.status)} dot>{formatStatus(c.status)}</Badge>
                  <p className="hidden md:block text-xs text-gray-500">{c.appliedDate}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Top Candidates */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white/5 border border-white/10 rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-white font-semibold">Top Candidates</h3>
            <Link to="/dashboard/candidates" className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors">
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-4">
            {topCandidates.map((c, i) => (
              <Link key={c.id} to={`/dashboard/candidates/${c.id}`} className="flex items-center gap-3 group">
                <span className="text-xs text-gray-500 w-4 flex-shrink-0">#{i + 1}</span>
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                  {c.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white group-hover:text-indigo-400 transition-colors truncate">{c.name}</p>
                  <p className="text-xs text-gray-400 truncate">{c.jobTitle}</p>
                </div>
                <div className="flex items-center gap-1 text-emerald-400">
                  <TrendingUp className="w-3 h-3" />
                  <span className="text-sm font-bold">{c.matchScore}%</span>
                </div>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
