export type JobStatus = 'active' | 'paused' | 'closed' | 'draft';
export type CandidateStatus = 'new' | 'screening' | 'interview' | 'offer' | 'hired' | 'rejected';
export type AssessmentType = 'technical' | 'behavioral' | 'cognitive' | 'language' | 'personality';
export type ExperienceLevel = 'junior' | 'mid' | 'senior' | 'lead' | 'executive';
export type Department = 'Engineering' | 'Product' | 'Design' | 'Marketing' | 'Sales' | 'HR' | 'Finance' | 'Operations';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'recruiter' | 'hiring_manager';
  avatar?: string;
  company: string;
}

export interface Job {
  id: string;
  title: string;
  department: Department;
  level: ExperienceLevel;
  location: string;
  type: 'full-time' | 'part-time' | 'contract' | 'remote';
  salaryMin: number;
  salaryMax: number;
  description: string;
  requirements: string[];
  skills: string[];
  candidatesCount: number;
  status: JobStatus;
  postedDate: string;
  closingDate?: string;
  hiringManager: string;
}

export interface WorkExperience {
  company: string;
  title: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string;
  location: string;
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  startYear: number;
  endYear?: number;
  gpa?: number;
}

export interface Skill {
  name: string;
  proficiency: number; // 0-100
  yearsOfExperience: number;
}

export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  jobId: string;
  jobTitle: string;
  status: CandidateStatus;
  matchScore: number;
  skills: Skill[];
  experience: WorkExperience[];
  education: Education[];
  appliedDate: string;
  resumeUrl?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  summary: string;
  aiAnalysis?: AIAnalysis;
}

export interface AIAnalysis {
  overallScore: number;
  skillMatch: number;
  experienceMatch: number;
  educationMatch: number;
  cultureFit: number;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  riskFactors: string[];
  rank: number;
}

export interface AssessmentQuestion {
  id: string;
  type: 'multiple-choice' | 'coding' | 'essay' | 'true-false';
  question: string;
  options?: string[];
  correctAnswer?: string;
  points: number;
  timeLimit?: number;
}

export interface Assessment {
  id: string;
  name: string;
  type: AssessmentType;
  duration: number; // minutes
  questions: AssessmentQuestion[];
  questionsCount: number;
  candidatesCompleted: number;
  avgScore: number;
  jobId?: string;
  createdAt: string;
  description: string;
}

export interface AssessmentResult {
  id: string;
  assessmentId: string;
  assessmentName: string;
  candidateId: string;
  score: number;
  maxScore: number;
  percentage: number;
  completedAt: string;
  timeTaken: number; // minutes
  status: 'passed' | 'failed' | 'pending';
}

export interface Report {
  id: string;
  candidateId: string;
  candidateName: string;
  jobId: string;
  jobTitle: string;
  overallScore: number;
  skillDimensions: { subject: string; score: number; fullMark: number }[];
  strengths: string[];
  weaknesses: string[];
  recommendations: { text: string; priority: 'high' | 'medium' | 'low' }[];
  generatedAt: string;
  recommendation: 'strong_hire' | 'hire' | 'hold' | 'no_hire';
}

export interface DashboardStats {
  totalJobs: number;
  activeJobs: number;
  totalCandidates: number;
  newCandidatesThisWeek: number;
  avgMatchScore: number;
  activeAssessments: number;
  timeToHire: number;
  offerAcceptanceRate: number;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  [key: string]: string | number;
}

export interface FunnelData {
  stage: string;
  count: number;
  percentage: number;
}
