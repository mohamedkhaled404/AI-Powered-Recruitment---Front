import { useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Plus, MapPin, Users, Calendar, Briefcase } from 'lucide-react';
import SearchBar from '../../shared/components/SearchBar';
import Badge, { getStatusColor, formatStatus } from '../../shared/components/Badge';
import Button from '../../shared/components/Button';
import EmptyState from '../../shared/components/EmptyState';
import { mockJobs } from '../../shared/constants/mockData';
import type { Department, ExperienceLevel, JobStatus } from '../../shared/types';

const departments = ['All', 'Engineering', 'Product', 'Design', 'Marketing', 'Sales', 'HR', 'Finance'];
const levels = ['All', 'junior', 'mid', 'senior', 'lead', 'executive'];

export default function JobsListPage() {
  const [search, setSearch] = useState('');
  const [dept, setDept] = useState('All');
  const [level, setLevel] = useState('All');

  const filtered = mockJobs.filter(j => {
    const matchSearch = j.title.toLowerCase().includes(search.toLowerCase()) || j.department.toLowerCase().includes(search.toLowerCase());
    const matchDept = dept === 'All' || j.department === dept;
    const matchLevel = level === 'All' || j.level === level;
    return matchSearch && matchDept && matchLevel;
  });

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Jobs</h1>
          <p className="text-gray-400 text-sm mt-1">{mockJobs.length} total positions</p>
        </div>
        <Link to="/dashboard/jobs/create">
          <Button leftIcon={<Plus className="w-4 h-4" />}>Post New Job</Button>
        </Link>
      </motion.div>

      {/* Filters */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex flex-col sm:flex-row gap-3">
        <SearchBar value={search} onChange={setSearch} placeholder="Search jobs..." className="flex-1" />
        <select
          value={dept}
          onChange={e => setDept(e.target.value)}
          className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 min-w-[150px]"
        >
          {departments.map(d => <option key={d} value={d} className="bg-[#1a1f3a]">{d}</option>)}
        </select>
        <select
          value={level}
          onChange={e => setLevel(e.target.value)}
          className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 min-w-[130px]"
        >
          {levels.map(l => <option key={l} value={l} className="bg-[#1a1f3a]">{l === 'All' ? 'All Levels' : l.charAt(0).toUpperCase() + l.slice(1)}</option>)}
        </select>
      </motion.div>

      {/* Jobs Grid */}
      {filtered.length === 0 ? (
        <EmptyState icon={<Briefcase className="w-8 h-8" />} title="No jobs found" description="Try adjusting your search or filters" />
      ) : (
        <motion.div
          initial="initial"
          animate="animate"
          variants={{ animate: { transition: { staggerChildren: 0.07 } } }}
          className="grid md:grid-cols-2 xl:grid-cols-3 gap-4"
        >
          {filtered.map((job) => (
            <motion.div
              key={job.id}
              variants={{ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } }}
              whileHover={{ y: -4 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-indigo-500/30 transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-white" />
                </div>
                <Badge color={getStatusColor(job.status)} dot>{formatStatus(job.status)}</Badge>
              </div>

              <h3 className="text-white font-semibold text-lg mb-1 group-hover:text-indigo-400 transition-colors">{job.title}</h3>
              <p className="text-indigo-400 text-sm mb-4">{job.department}</p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-gray-400 text-xs">
                  <MapPin className="w-3.5 h-3.5" />
                  {job.location}
                </div>
                <div className="flex items-center gap-2 text-gray-400 text-xs">
                  <Users className="w-3.5 h-3.5" />
                  {job.candidatesCount} candidates
                </div>
                <div className="flex items-center gap-2 text-gray-400 text-xs">
                  <Calendar className="w-3.5 h-3.5" />
                  Posted {job.postedDate}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-5">
                {job.skills.slice(0, 3).map(skill => (
                  <span key={skill} className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">{skill}</span>
                ))}
                {job.skills.length > 3 && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-gray-400">+{job.skills.length - 3}</span>
                )}
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-400 capitalize">{job.level} • {job.type}</span>
                <Link to={`/dashboard/jobs/${job.id}`}>
                  <Button variant="outline" size="sm">View</Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
