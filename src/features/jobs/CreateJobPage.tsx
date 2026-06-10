import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { useForm } from 'react-hook-form';
import { ChevronRight, ChevronLeft, Check, Plus, X } from 'lucide-react';
import Button from '../../shared/components/Button';

interface JobFormData {
  title: string;
  department: string;
  level: string;
  location: string;
  type: string;
  salaryMin: number;
  salaryMax: number;
  description: string;
  requirements: string;
  skills: string[];
}

const STEPS = ['Basic Info', 'Requirements', 'Description', 'Review'];

export default function CreateJobPage() {
  const [step, setStep] = useState(0);
  const [skills, setSkills] = useState<string[]>(['React', 'TypeScript']);
  const [skillInput, setSkillInput] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const { register, handleSubmit, getValues, formState: { errors } } = useForm<JobFormData>({
    defaultValues: {
      title: '',
      department: 'Engineering',
      level: 'senior',
      location: 'Remote',
      type: 'full-time',
      salaryMin: 100000,
      salaryMax: 150000,
      description: '',
      requirements: '',
    }
  });

  const addSkill = () => {
    if (skillInput.trim() && !skills.includes(skillInput.trim())) {
      setSkills(prev => [...prev, skillInput.trim()]);
      setSkillInput('');
    }
  };

  const removeSkill = (skill: string) => setSkills(prev => prev.filter(s => s !== skill));

  const onSubmit = async () => {
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 1200));
    setSubmitting(false);
    navigate('/dashboard/jobs');
  };

  const values = getValues();

  const stepContent = [
    // Step 0: Basic Info
    <div className="space-y-5" key="step0">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-gray-300 mb-1.5">Job Title *</label>
          <input
            {...register('title', { required: 'Title is required' })}
            placeholder="e.g. Senior Frontend Engineer"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
          />
          {errors.title && <p className="text-red-400 text-xs mt-1">{errors.title.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">Department</label>
          <select {...register('department')} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50">
            {['Engineering', 'Product', 'Design', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations'].map(d => (
              <option key={d} value={d} className="bg-[#1a1f3a]">{d}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">Experience Level</label>
          <select {...register('level')} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50">
            {['junior', 'mid', 'senior', 'lead', 'executive'].map(l => (
              <option key={l} value={l} className="bg-[#1a1f3a]">{l.charAt(0).toUpperCase() + l.slice(1)}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">Location</label>
          <input {...register('location')} placeholder="e.g. San Francisco, CA or Remote" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">Employment Type</label>
          <select {...register('type')} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50">
            {['full-time', 'part-time', 'contract', 'remote'].map(t => (
              <option key={t} value={t} className="bg-[#1a1f3a]">{t.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">Salary Min ($)</label>
          <input {...register('salaryMin', { valueAsNumber: true })} type="number" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">Salary Max ($)</label>
          <input {...register('salaryMax', { valueAsNumber: true })} type="number" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
        </div>
      </div>
    </div>,

    // Step 1: Requirements
    <div className="space-y-5" key="step1">
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1.5">Requirements (one per line)</label>
        <textarea
          {...register('requirements')}
          rows={6}
          placeholder="5+ years of experience&#10;Strong TypeScript knowledge&#10;Experience with React"
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Required Skills</label>
        <div className="flex gap-2 mb-3">
          <input
            value={skillInput}
            onChange={e => setSkillInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addSkill(); } }}
            placeholder="Add a skill..."
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 text-sm"
          />
          <Button variant="secondary" size="sm" onClick={addSkill} leftIcon={<Plus className="w-4 h-4" />}>Add</Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {skills.map(skill => (
            <span key={skill} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-sm">
              {skill}
              <button onClick={() => removeSkill(skill)} className="text-indigo-400 hover:text-white transition-colors">
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      </div>
    </div>,

    // Step 2: Description
    <div className="space-y-5" key="step2">
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1.5">Job Description *</label>
        <textarea
          {...register('description', { required: 'Description is required' })}
          rows={10}
          placeholder="Describe the role, responsibilities, team, and what makes this position exciting..."
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none"
        />
        {errors.description && <p className="text-red-400 text-xs mt-1">{errors.description.message}</p>}
      </div>
    </div>,

    // Step 3: Review
    <div className="space-y-6" key="step3">
      <div className="bg-white/3 border border-white/10 rounded-2xl p-6 space-y-5">
        <h3 className="text-lg font-semibold text-white border-b border-white/10 pb-3">Review Job Posting</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { label: 'Title', val: values.title || '—' },
            { label: 'Department', val: values.department },
            { label: 'Level', val: values.level },
            { label: 'Location', val: values.location },
            { label: 'Type', val: values.type },
            { label: 'Salary', val: `$${(values.salaryMin || 0).toLocaleString()} - $${(values.salaryMax || 0).toLocaleString()}` },
          ].map(({ label, val }) => (
            <div key={label}>
              <p className="text-xs text-gray-500 mb-1">{label}</p>
              <p className="text-white text-sm font-medium capitalize">{val}</p>
            </div>
          ))}
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-2">Skills</p>
          <div className="flex flex-wrap gap-1.5">
            {skills.map(s => (
              <span key={s} className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/20">{s}</span>
            ))}
          </div>
        </div>
        {values.description && (
          <div>
            <p className="text-xs text-gray-500 mb-1">Description Preview</p>
            <p className="text-gray-300 text-sm line-clamp-3">{values.description}</p>
          </div>
        )}
      </div>
    </div>,
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white">Post New Job</h1>
        <p className="text-gray-400 text-sm mt-1">Fill in the details to create a new job posting</p>
      </motion.div>

      {/* Step indicator */}
      <div className="flex items-center gap-2">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`flex items-center gap-2 ${i <= step ? 'text-indigo-400' : 'text-gray-600'}`}>
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border transition-all ${
                i < step ? 'bg-indigo-600 border-indigo-600 text-white' :
                i === step ? 'bg-indigo-600/20 border-indigo-500 text-indigo-400' :
                'bg-white/5 border-white/10 text-gray-500'
              }`}>
                {i < step ? <Check className="w-3 h-3" /> : i + 1}
              </div>
              <span className={`text-sm hidden sm:block ${i === step ? 'text-white font-medium' : ''}`}>{s}</span>
            </div>
            {i < STEPS.length - 1 && <div className={`flex-1 h-px mx-1 ${i < step ? 'bg-indigo-600' : 'bg-white/10'}`} style={{ minWidth: 20 }} />}
          </div>
        ))}
      </div>

      {/* Step Content */}
      <motion.div
        key={step}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-white/5 border border-white/10 rounded-2xl p-6"
      >
        <h2 className="text-lg font-semibold text-white mb-6">{STEPS[step]}</h2>
        {stepContent[step]}
      </motion.div>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button
          variant="ghost"
          onClick={() => setStep(s => s - 1)}
          disabled={step === 0}
          leftIcon={<ChevronLeft className="w-4 h-4" />}
        >
          Back
        </Button>
        {step < STEPS.length - 1 ? (
          <Button
            onClick={() => setStep(s => s + 1)}
            rightIcon={<ChevronRight className="w-4 h-4" />}
          >
            Continue
          </Button>
        ) : (
          <Button
            onClick={handleSubmit(onSubmit)}
            loading={submitting}
            leftIcon={<Check className="w-4 h-4" />}
          >
            Publish Job
          </Button>
        )}
      </div>
    </div>
  );
}
