import { useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Users, MapPin, Star, ChevronUp, ChevronDown, SlidersHorizontal } from 'lucide-react';
import SearchBar from '../../shared/components/SearchBar';
import Badge, { getStatusColor, formatStatus } from '../../shared/components/Badge';
import EmptyState from '../../shared/components/EmptyState';
import { mockCandidates } from '../../shared/constants/mockData';
import type { CandidateStatus } from '../../shared/types';

const STATUSES: CandidateStatus[] = ['new', 'screening', 'interview', 'offer', 'hired', 'rejected'];

export default function CandidatesListPage() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [sortBy, setSortBy] = useState<'matchScore' | 'name' | 'appliedDate'>('matchScore');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const toggleSort = (col: typeof sortBy) => {
    if (sortBy === col) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortBy(col); setSortDir('desc'); }
  };

  const filtered = mockCandidates
    .filter(c => {
      const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.jobTitle.toLowerCase().includes(search.toLowerCase()) ||
        c.location.toLowerCase().includes(search.toLowerCase());
      const matchStatus = status === 'All' || c.status === status;
      return matchSearch && matchStatus;
    })
    .sort((a, b) => {
      let av: string | number = a[sortBy];
      let bv: string | number = b[sortBy];
      if (typeof av === 'string' && typeof bv === 'string') {
        return sortDir === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av);
      }
      return sortDir === 'asc' ? (av as number) - (bv as number) : (bv as number) - (av as number);
    });

  const SortIcon = ({ col }: { col: typeof sortBy }) => {
    if (sortBy !== col) return <ChevronUp className="w-3 h-3 opacity-30" />;
    return sortDir === 'asc' ? <ChevronUp className="w-3 h-3 text-indigo-400" /> : <ChevronDown className="w-3 h-3 text-indigo-400" />;
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Candidates</h1>
          <p className="text-gray-400 text-sm mt-1">{mockCandidates.length} total candidates</p>
        </div>
        <div className="flex items-center gap-2 text-gray-400 text-sm">
          <SlidersHorizontal className="w-4 h-4" />
          <span>Filtered: {filtered.length}</span>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex flex-col sm:flex-row gap-3">
        <SearchBar value={search} onChange={setSearch} placeholder="Search candidates..." className="flex-1" />
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setStatus('All')}
            className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all ${status === 'All' ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white/5 text-gray-400 border-white/10 hover:border-white/20'}`}
          >
            All
          </button>
          {STATUSES.map(s => (
            <button
              key={s}
              onClick={() => setStatus(s)}
              className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all capitalize ${status === s ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white/5 text-gray-400 border-white/10 hover:border-white/20'}`}
            >
              {s}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Sort controls */}
      <div className="flex gap-3 text-xs text-gray-400">
        <span>Sort by:</span>
        {(['matchScore', 'name', 'appliedDate'] as const).map(col => (
          <button
            key={col}
            onClick={() => toggleSort(col)}
            className="flex items-center gap-1 hover:text-white transition-colors"
          >
            {col === 'matchScore' ? 'Score' : col === 'name' ? 'Name' : 'Date'}
            <SortIcon col={col} />
          </button>
        ))}
      </div>

      {/* Candidates */}
      {filtered.length === 0 ? (
        <EmptyState icon={<Users className="w-8 h-8" />} title="No candidates found" description="Try adjusting your search or status filter" />
      ) : (
        <motion.div
          initial="initial"
          animate="animate"
          variants={{ animate: { transition: { staggerChildren: 0.06 } } }}
          className="grid md:grid-cols-2 xl:grid-cols-3 gap-4"
        >
          {filtered.map((c) => (
            <motion.div
              key={c.id}
              variants={{ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } }}
              whileHover={{ y: -4 }}
            >
              <Link
                to={`/dashboard/candidates/${c.id}`}
                className="block bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-indigo-500/30 transition-all group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold flex-shrink-0">
                      {c.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-white font-semibold group-hover:text-indigo-400 transition-colors">{c.name}</p>
                      <p className="text-gray-400 text-xs">{c.jobTitle}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-yellow-400 justify-end">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span className="text-white font-bold text-lg">{c.matchScore}</span>
                    </div>
                    <span className="text-xs text-gray-500">match %</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-gray-400 text-xs mb-3">
                  <MapPin className="w-3 h-3" />
                  {c.location}
                </div>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {c.skills.slice(0, 3).map(skill => (
                    <span key={skill.name} className="text-xs px-2 py-0.5 rounded-full bg-white/8 text-gray-300 border border-white/10">{skill.name}</span>
                  ))}
                  {c.skills.length > 3 && <span className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-gray-500">+{c.skills.length - 3}</span>}
                </div>

                <div className="flex items-center justify-between">
                  <Badge color={getStatusColor(c.status)} dot>{formatStatus(c.status)}</Badge>
                  <span className="text-xs text-gray-500">{c.appliedDate}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
