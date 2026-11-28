import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute.jsx';

// Layouts
import { PublicLayout } from '../components/layout/PublicLayout.jsx';
import { JobSeekerLayout } from '../components/layout/JobSeekerLayout.jsx';
import { RecruiterLayout } from '../components/layout/RecruiterLayout.jsx';
import { AdminLayout } from '../components/layout/AdminLayout.jsx';

// Public Pages
import { HomePage } from '../pages/public/HomePage.jsx';
import { FindJobsPage } from '../pages/public/FindJobsPage.jsx';
import { JobDetailsPage } from '../pages/public/JobDetailsPage.jsx';
import { CompaniesPage } from '../pages/public/CompaniesPage.jsx';
import { CompanyDetailsPage } from '../pages/public/CompanyDetailsPage.jsx';
import { CareerAdvicePage } from '../pages/public/CareerAdvicePage.jsx';
import { ArticleDetailPage } from '../pages/public/ArticleDetailPage.jsx';
import { AboutPage } from '../pages/public/AboutPage.jsx';
import { ContactPage } from '../pages/public/ContactPage.jsx';
import { NotFoundPage, UnauthorizedPage } from '../pages/public/ErrorPages.jsx';

// Auth Pages
import { LoginPage } from '../pages/auth/LoginPage.jsx';
import { RegisterSeekerPage } from '../pages/auth/RegisterSeekerPage.jsx';
import { RegisterRecruiterPage } from '../pages/auth/RegisterRecruiterPage.jsx';
import { ForgotPasswordPage, ResetPasswordPage, VerifyEmailPage } from '../pages/auth/PasswordAndVerificationPages.jsx';

// Job Seeker Pages
import { SeekerDashboardPage } from '../pages/jobseeker/SeekerDashboardPage.jsx';
import { SeekerProfilePage } from '../pages/jobseeker/SeekerProfilePage.jsx';
import { SeekerEditProfilePage } from '../pages/jobseeker/SeekerEditProfilePage.jsx';
import { ResumeManagementPage } from '../pages/jobseeker/ResumeManagementPage.jsx';
import { SkillsEducationPage } from '../pages/jobseeker/SkillsEducationPage.jsx';
import { EmploymentHistoryPage } from '../pages/jobseeker/EmploymentHistoryPage.jsx';
import { SavedJobsPage } from '../pages/jobseeker/SavedJobsPage.jsx';
import { AppliedJobsPage } from '../pages/jobseeker/AppliedJobsPage.jsx';
import { ApplicationTrackingPage } from '../pages/jobseeker/ApplicationTrackingPage.jsx';
import { JobAlertsPage, RecommendedJobsPage, InterviewSchedulePage } from '../pages/jobseeker/SeekerAlertsAndInterviews.jsx';
import { SeekerNotificationsPage, SeekerSettingsPage } from '../pages/jobseeker/SeekerNotificationsAndSettings.jsx';

// Recruiter Pages
import { RecruiterDashboardPage } from '../pages/recruiter/RecruiterDashboardPage.jsx';
import { PostJobPage } from '../pages/recruiter/PostJobPage.jsx';
import { ManageJobsPage } from '../pages/recruiter/ManageJobsPage.jsx';
import { EditJobPage } from '../pages/recruiter/EditJobPage.jsx';
import { RecruiterApplicantsPage } from '../pages/recruiter/RecruiterApplicantsPage.jsx';
import { CandidateProfilePage } from '../pages/recruiter/CandidateProfilePage.jsx';
import { ShortlistedCandidatesPage, RejectedCandidatesPage } from '../pages/recruiter/PipelineFilterPages.jsx';
import { ScheduleInterviewPage, InterviewCalendarPage } from '../pages/recruiter/InterviewPages.jsx';
import { CompanyProfilePage, EditCompanyProfilePage, RecruiterNotificationsPage, RecruiterSettingsPage } from '../pages/recruiter/CompanyAndSettingsPages.jsx';

// Admin Pages
import { AdminDashboardPage } from '../pages/admin/AdminDashboardPage.jsx';
import { JobApprovalQueuePage, ReportedJobsPage, CompanyVerificationPage } from '../pages/admin/AdminModerationPages.jsx';
import { UserManagementPage, JobManagementPage, CompanyManagementPage, ApplicationOverviewPage } from '../pages/admin/AdminEntityPages.jsx';
import {
  CategoriesManagementPage,
  SkillsManagementPage,
  IndustriesManagementPage,
  LocationsManagementPage,
  CareerArticlesManagementPage,
  ReportsAnalyticsPage
} from '../pages/admin/AdminTaxonomyAndCmsPages.jsx';
import { AuditLogPage, AdminProfilePage, AdminSettingsPage } from '../pages/admin/AdminAuditAndSettingsPages.jsx';

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/jobs" element={<FindJobsPage />} />
        <Route path="/jobs/:id" element={<JobDetailsPage />} />
        <Route path="/companies" element={<CompaniesPage />} />
        <Route path="/companies/:id" element={<CompanyDetailsPage />} />
        <Route path="/career-advice" element={<CareerAdvicePage />} />
        <Route path="/career-advice/:slug" element={<ArticleDetailPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* Auth Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register/seeker" element={<RegisterSeekerPage />} />
        <Route path="/register/recruiter" element={<RegisterRecruiterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route path="/verify-email" element={<VerifyEmailPage />} />
        <Route path="/unauthorized" element={<UnauthorizedPage />} />
      </Route>

      {/* Job Seeker Protected Routes */}
      <Route
        path="/seeker"
        element={
          <ProtectedRoute allowedRoles={['seeker', 'admin']}>
            <JobSeekerLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/seeker/dashboard" replace />} />
        <Route path="dashboard" element={<SeekerDashboardPage />} />
        <Route path="profile" element={<SeekerProfilePage />} />
        <Route path="edit-profile" element={<SeekerEditProfilePage />} />
        <Route path="resume" element={<ResumeManagementPage />} />
        <Route path="skills-education" element={<SkillsEducationPage />} />
        <Route path="employment-history" element={<EmploymentHistoryPage />} />
        <Route path="saved-jobs" element={<SavedJobsPage />} />
        <Route path="applied-jobs" element={<AppliedJobsPage />} />
        <Route path="tracking" element={<ApplicationTrackingPage />} />
        <Route path="alerts" element={<JobAlertsPage />} />
        <Route path="recommended" element={<RecommendedJobsPage />} />
        <Route path="interviews" element={<InterviewSchedulePage />} />
        <Route path="notifications" element={<SeekerNotificationsPage />} />
        <Route path="settings" element={<SeekerSettingsPage />} />
      </Route>

      {/* Recruiter / Employer Protected Routes */}
      <Route
        path="/recruiter"
        element={
          <ProtectedRoute allowedRoles={['recruiter', 'admin']}>
            <RecruiterLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/recruiter/dashboard" replace />} />
        <Route path="dashboard" element={<RecruiterDashboardPage />} />
        <Route path="post-job" element={<PostJobPage />} />
        <Route path="manage-jobs" element={<ManageJobsPage />} />
        <Route path="edit-job/:id" element={<EditJobPage />} />
        <Route path="applicants" element={<RecruiterApplicantsPage />} />
        <Route path="candidate/:id" element={<CandidateProfilePage />} />
        <Route path="shortlisted" element={<ShortlistedCandidatesPage />} />
        <Route path="rejected" element={<RejectedCandidatesPage />} />
        <Route path="schedule-interview" element={<ScheduleInterviewPage />} />
        <Route path="interviews" element={<InterviewCalendarPage />} />
        <Route path="company-profile" element={<CompanyProfilePage />} />
        <Route path="edit-company-profile" element={<EditCompanyProfilePage />} />
        <Route path="notifications" element={<RecruiterNotificationsPage />} />
        <Route path="settings" element={<RecruiterSettingsPage />} />
      </Route>

      {/* Admin Protected Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboardPage />} />
        <Route path="analytics" element={<ReportsAnalyticsPage />} />
        <Route path="audit-logs" element={<AuditLogPage />} />
        <Route path="job-approvals" element={<JobApprovalQueuePage />} />
        <Route path="reported-jobs" element={<ReportedJobsPage />} />
        <Route path="company-verification" element={<CompanyVerificationPage />} />
        <Route path="users" element={<UserManagementPage defaultRoleFilter="All" />} />
        <Route path="jobseekers" element={<UserManagementPage defaultRoleFilter="Seekers" />} />
        <Route path="recruiters" element={<UserManagementPage defaultRoleFilter="Recruiters" />} />
        <Route path="companies" element={<CompanyManagementPage />} />
        <Route path="jobs" element={<JobManagementPage />} />
        <Route path="applications" element={<ApplicationOverviewPage />} />
        <Route path="categories" element={<CategoriesManagementPage />} />
        <Route path="skills" element={<SkillsManagementPage />} />
        <Route path="industries" element={<IndustriesManagementPage />} />
        <Route path="locations" element={<LocationsManagementPage />} />
        <Route path="articles" element={<CareerArticlesManagementPage />} />
        <Route path="notifications" element={<SeekerNotificationsPage />} />
        <Route path="profile" element={<AdminProfilePage />} />
        <Route path="settings" element={<AdminSettingsPage />} />
      </Route>

      {/* 404 Catch All */}
      <Route path="*" element={<PublicLayout />}>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
};
