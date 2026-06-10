import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router';
import { motion } from 'motion/react';
import { ArrowLeft, Clock, ChevronLeft, ChevronRight, Send, CheckCircle2 } from 'lucide-react';
import Button from '../../shared/components/Button';
import Badge from '../../shared/components/Badge';
import { mockAssessments } from '../../shared/constants/mockData';

const STARTER_CODE = `// Write your solution here
function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    // TODO: Implement fetch logic
  }, [url]);

  return { data, loading, error };
}`;

export default function AssessmentDetailPage() {
  const { id } = useParams();
  const assessment = mockAssessments.find(a => a.id === id) || mockAssessments[0];

  const [started, setStarted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [code, setCode] = useState(STARTER_CODE);
  const [timeLeft, setTimeLeft] = useState(assessment.duration * 60);
  const [submitted, setSubmitted] = useState(false);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  useEffect(() => {
    if (!started || submitted) return;
    const interval = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { clearInterval(interval); setSubmitted(true); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [started, submitted]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  const totalQ = assessment.questionsCount;
  const progress = Math.round(((currentQ + 1) / totalQ) * 100);

  if (submitted) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center max-w-md">
          <div className="w-20 h-20 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-emerald-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">Assessment Submitted!</h2>
          <p className="text-gray-400 mb-8">Your responses have been submitted. Results will be available after AI scoring.</p>
          <Link to="/dashboard/assessments">
            <Button>Back to Assessments</Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  if (!started) {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <Link to="/dashboard/assessments" className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Assessments
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center mx-auto mb-6">
            <Clock className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">{assessment.name}</h1>
          <Badge color="indigo" className="mb-4">{assessment.type}</Badge>
          <p className="text-gray-400 mb-8 leading-relaxed">{assessment.description}</p>

          <div className="grid grid-cols-3 gap-4 mb-8">
            {[
              { label: 'Duration', val: `${assessment.duration} minutes` },
              { label: 'Questions', val: assessment.questionsCount },
              { label: 'Avg Score', val: `${assessment.avgScore}%` },
            ].map(({ label, val }) => (
              <div key={label} className="bg-white/5 rounded-xl p-4">
                <p className="text-2xl font-bold text-white">{val}</p>
                <p className="text-gray-400 text-xs mt-1">{label}</p>
              </div>
            ))}
          </div>

          <div className="bg-indigo-900/30 border border-indigo-500/20 rounded-xl p-4 mb-8 text-left">
            <h4 className="text-indigo-400 font-medium mb-2 text-sm">Instructions</h4>
            <ul className="text-gray-300 text-sm space-y-1.5">
              <li>• The timer starts when you begin the assessment</li>
              <li>• You can navigate between questions freely</li>
              <li>• Code questions provide an editor with syntax highlighting</li>
              <li>• Submit before time expires to save your answers</li>
            </ul>
          </div>

          <Button size="lg" onClick={() => setStarted(true)} className="w-full">
            Start Assessment
          </Button>
        </motion.div>
      </div>
    );
  }

  const question = assessment.questions[currentQ] || {
    id: `q${currentQ}`,
    type: 'coding' as const,
    question: `Question ${currentQ + 1}: Solve the following problem and explain your approach.`,
    points: 10,
  };

  const isCodeQuestion = question.type === 'coding';
  const timerColor = timeLeft < 300 ? 'text-red-400' : timeLeft < 600 ? 'text-orange-400' : 'text-white';

  return (
    <div className="h-[calc(100vh-7rem)] flex flex-col">
      {/* Assessment Header */}
      <div className="bg-[#0d0f24] border-b border-white/10 px-4 py-3 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-4">
          <h2 className="text-white font-medium text-sm hidden sm:block">{assessment.name}</h2>
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <span>Q {currentQ + 1}/{totalQ}</span>
            <div className="w-24 h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-500 rounded-full transition-all" style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className={`flex items-center gap-1.5 font-mono text-lg font-bold ${timerColor}`}>
            <Clock className="w-4 h-4" />
            {formatTime(timeLeft)}
          </div>
          <Button size="sm" leftIcon={<Send className="w-4 h-4" />} onClick={() => setSubmitted(true)}>
            Submit
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className={`flex-1 flex overflow-hidden ${isCodeQuestion ? 'flex-row' : 'flex-col'}`}>
        {/* Question Panel */}
        <div className={`flex flex-col bg-[#111827] border-r border-white/10 overflow-y-auto ${isCodeQuestion ? 'w-1/3 flex-shrink-0' : 'w-full'}`}>
          <div className="p-5 flex-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs text-gray-500">Question {currentQ + 1}</span>
              <Badge color="indigo">{question.type}</Badge>
              <span className="text-xs text-gray-500">{question.points} pts</span>
            </div>
            <p className="text-white text-sm leading-relaxed mb-6">{question.question}</p>

            {question.type === 'multiple-choice' && question.options && (
              <div className="space-y-3">
                {question.options.map((opt, i) => (
                  <label key={i} className="flex items-start gap-3 cursor-pointer group">
                    <input
                      type="radio"
                      name={`q-${currentQ}`}
                      value={opt}
                      checked={answers[currentQ] === opt}
                      onChange={() => setAnswers(prev => ({ ...prev, [currentQ]: opt }))}
                      className="mt-0.5 accent-indigo-500"
                    />
                    <span className={`text-sm ${answers[currentQ] === opt ? 'text-white' : 'text-gray-300'} group-hover:text-white transition-colors`}>{opt}</span>
                  </label>
                ))}
              </div>
            )}

            {question.type === 'essay' && (
              <textarea
                value={answers[currentQ] || ''}
                onChange={e => setAnswers(prev => ({ ...prev, [currentQ]: e.target.value }))}
                rows={8}
                placeholder="Write your answer here..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none"
              />
            )}
          </div>

          {/* Navigation */}
          <div className="p-4 border-t border-white/10 flex justify-between">
            <Button variant="ghost" size="sm" disabled={currentQ === 0} onClick={() => setCurrentQ(q => q - 1)} leftIcon={<ChevronLeft className="w-4 h-4" />}>Prev</Button>
            <Button variant="ghost" size="sm" disabled={currentQ >= totalQ - 1} onClick={() => setCurrentQ(q => q + 1)} rightIcon={<ChevronRight className="w-4 h-4" />}>Next</Button>
          </div>
        </div>

        {/* Code Editor (for coding questions) */}
        {isCodeQuestion && (
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-2 bg-[#0d0f24] border-b border-white/10 flex-shrink-0">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
              </div>
              <span className="text-gray-400 text-xs ml-2">solution.ts</span>
            </div>
            <div className="flex-1 overflow-hidden">
              <textarea
                value={code}
                onChange={e => setCode(e.target.value)}
                className="w-full h-full bg-[#0a0c14] text-gray-300 font-mono text-sm p-5 resize-none focus:outline-none border-0"
                spellCheck={false}
                style={{ fontFamily: "'JetBrains Mono', monospace", lineHeight: '1.6' }}
              />
            </div>
            <div className="px-4 py-2 border-t border-white/10 flex items-center justify-between bg-[#0d0f24]">
              <div className="flex gap-2 text-xs text-gray-500">
                <span>TypeScript</span>
                <span>•</span>
                <span>{code.split('\n').length} lines</span>
              </div>
              <button className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">Run Tests</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
