import { createBrowserRouter } from 'react-router';

import LandingLayout from './layouts/LandingLayout';
import AuthLayout from './layouts/AuthLayout';
import DashboardLayout from './layouts/DashboardLayout';

import LandingPage from '../features/landing/LandingPage';
import LoginPage from '../features/auth/LoginPage';
import RegisterPage from '../features/auth/RegisterPage';
import ForgotPasswordPage from '../features/auth/ForgotPasswordPage';
import DashboardPage from '../features/dashboard/DashboardPage';
import JobsListPage from '../features/jobs/JobsListPage';
import CreateJobPage from '../features/jobs/CreateJobPage';
import JobDetailPage from '../features/jobs/JobDetailPage';
import CandidatesListPage from '../features/candidates/CandidatesListPage';
import CandidateProfilePage from '../features/candidates/CandidateProfilePage';
import AssessmentsListPage from '../features/assessments/AssessmentsListPage';
import AssessmentDetailPage from '../features/assessments/AssessmentDetailPage';
import AIScreeningPage from '../features/screening/AIScreeningPage';
import ReportPage from '../features/reports/ReportPage';
import SettingsPage from '../features/settings/SettingsPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: LandingLayout,
    children: [
      { index: true, Component: LandingPage },
    ],
  },
  {
    path: '/forgot-password',
    Component: ForgotPasswordPage,
  },
  {
    Component: AuthLayout,
    children: [
      { path: '/login', Component: LoginPage },
      { path: '/register', Component: RegisterPage },
    ],
  },
  {
    path: '/dashboard',
    Component: DashboardLayout,
    children: [
      { index: true, Component: DashboardPage },
      { path: 'jobs', Component: JobsListPage },
      { path: 'jobs/create', Component: CreateJobPage },
      { path: 'jobs/:id', Component: JobDetailPage },
      { path: 'candidates', Component: CandidatesListPage },
      { path: 'candidates/:id', Component: CandidateProfilePage },
      { path: 'assessments', Component: AssessmentsListPage },
      { path: 'assessments/:id', Component: AssessmentDetailPage },
      { path: 'screening', Component: AIScreeningPage },
      { path: 'reports', Component: ReportPage },
      { path: 'settings', Component: SettingsPage },
    ],
  },
]);
