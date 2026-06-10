import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ClipboardList, Clock, Users, Star, Plus } from 'lucide-react';
import Button from '../../shared/components/Button';
import Badge from '../../shared/components/Badge';
import { mockAssessments } from '../../shared/constants/mockData';

const typeColors: Record<string, 'indigo' | 'purple' | 'cyan' | 'orange'> = {
  technical: 'indigo',
  behavioral: 'purple',
  cognitive: 'cyan',
  language: 'orange',
  personality: 'purple',
};

export default function AssessmentsListPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Assessments</h1>
          <p className="text-gray-400 text-sm mt-1">{mockAssessments.length} assessments configured</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>Create Assessment</Button>
      </motion.div>

      <motion.div
        initial="initial"
        animate="animate"
        variants={{ animate: { transition: { staggerChildren: 0.08 } } }}
        className="grid md:grid-cols-2 xl:grid-cols-3 gap-5"
      >
        {mockAssessments.map((assessment) => (
          <motion.div
            key={assessment.id}
            variants={{ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } }}
            whileHover={{ y: -4 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-indigo-500/30 transition-all group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center flex-shrink-0">
                <ClipboardList className="w-6 h-6 text-white" />
              </div>
              <Badge color={typeColors[assessment.type] || 'indigo'}>{assessment.type}</Badge>
            </div>

            <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-indigo-400 transition-colors">{assessment.name}</h3>
            <p className="text-gray-400 text-sm mb-5 line-clamp-2">{assessment.description}</p>

            <div className="grid grid-cols-3 gap-3 mb-5">
              <div className="bg-white/5 rounded-xl p-3 text-center">
                <div className="flex items-center justify-center gap-1 text-indigo-400 mb-1"><Clock className="w-3.5 h-3.5" /></div>
                <p className="text-white font-bold text-sm">{assessment.duration}m</p>
                <p className="text-gray-500 text-xs">Duration</p>
              </div>
              <div className="bg-white/5 rounded-xl p-3 text-center">
                <div className="flex items-center justify-center gap-1 text-purple-400 mb-1"><ClipboardList className="w-3.5 h-3.5" /></div>
                <p className="text-white font-bold text-sm">{assessment.questionsCount}</p>
                <p className="text-gray-500 text-xs">Questions</p>
              </div>
              <div className="bg-white/5 rounded-xl p-3 text-center">
                <div className="flex items-center justify-center gap-1 text-cyan-400 mb-1"><Users className="w-3.5 h-3.5" /></div>
                <p className="text-white font-bold text-sm">{assessment.candidatesCompleted}</p>
                <p className="text-gray-500 text-xs">Completed</p>
              </div>
            </div>

            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="text-white font-medium text-sm">{assessment.avgScore}%</span>
                <span className="text-gray-400 text-xs">avg score</span>
              </div>
            </div>

            <Link to={`/dashboard/assessments/${assessment.id}`}>
              <Button variant="outline" size="sm" className="w-full">View Details</Button>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
