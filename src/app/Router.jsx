import { createBrowserRouter, Navigate } from "react-router-dom";
import MainLayout from "../components/layouts/MainLayout";
import LoginPage from "../components/auth/LoginPage";
import RegisterPage from "../components/auth/RegisterPage";
import OAuthCallbackPage from "../components/auth/OAuthCallbackPage";
import ProjectsPage from "../components/projects/freelancer/ProjectsPage";
import MyProjectsPage from "../components/projects/employer/MyProjectsPage";
import MessagesPage from "../components/messages/MessagesPage";
import ProjectDetailsPage from "../components/projects/ProjectDetailsPage";
import ProposalsPage from "../components/proposals/ProposalsPage";
import ProposalDetailsPage from "../components/proposals/ProposalDetailsPage";
import RoleBasedDashboard from "../components/dashboard/RoleBasedDashboard";
import PaymentsPage from "../components/finance/employer/PaymentsPage";
import EarningsPage from "../components/finance/freelancer/EarningsPage";
import ContractsPage from "../components/contracts/ContractsPage";
import ContractWorkspacePage from "../components/contracts/ContractWorkSpacePage";
import AccountSettings from "../components/setting/Account/AccountSettings";
import SecuritySettings from "../components/setting/Security/SecuritySettings";
import NotificationsSettings from "../components/setting/Notification/NotificationsSettings";
import SettingsLayout from "../components/setting/shared/SettingsLayout";
import ActivityLogSettings from "../components/setting/ActivityLog/ActivityLogSettings";
import PrivacySettings from "../components/setting/Privacy/PrivacySettings";
import ConnectedAccountsSettings from "../components/setting/ConnectedAccount/ConnectedAccountsSettings";
import AdminProjectCategories from "../components/admin/pages/AdminProjectCategories";
import AdminLayout from "../components/admin/layouts/AdminLayout";
import AdminDashboard from "../components/admin/pages/dashboard/AdminDashboard";
import AdminUsers from "../components/admin/pages/users/AdminUsers";
import AdminSkills from "../components/admin/pages/skills/AdminSkills";
import AdminTickets from "../components/admin/pages/AdminTickets";
import AdminContent from "../components/admin/pages/AdminContent";
import AdminReports from "../components/admin/pages/AdminReports";
import AdminSettings from "../components/admin/pages/AdminSettings";
import ProtectedRoute from "../components/auth/ProtectedRoute";
import RoleProtectedRoute from "../components/auth/RoleProtectedRoute";
import EmailVerifiedPage from "../components/auth/EmailVerifiedPage";
import VerifyEmailPage from "../components/auth/VerifyEmailPage";
import ForgotPasswordPage from "../components/auth/ForgotPasswordPage";
import ResetPasswordPage from "../components/auth/ResetPasswordPage"
import AdminRoles from "../components/admin/pages/roles/AdminRoles";
import AdminPermissions from "../components/admin/pages/permissions/AdminPermissions";
import AdminDepartments from "../components/admin/pages/departments/AdminDepartments";
import AdminProvinces from "../components/admin/pages/provinces/AdminProvinces";
import AdminSubscriptions from "../components/admin/pages/subscriptions/AdminSubscriptions";
import ProfessionalProfilePage from "../components/profile/shared/ProfessionalProfilePage";
import AccountOverview from "../components/setting/Account/AccountOverview/AccountOverview";
import EmailChangeVerifiedPage from "../components/auth/EmailChangeVerifiedPage";
import AdminCountries from "../components/admin/pages/countries/AdminCountries";

const Placeholder = ({ title }) => (
  <div style={{ padding: 20 }}>{title}</div>
);

export const Router = createBrowserRouter([
  {
    path: "/auth",
    children: [
      { path: "login", element: <LoginPage /> },
      { path: "register", element: <RegisterPage /> },
      {
        path: "email-verified",
        element: <EmailVerifiedPage />,
      },
      {
        path: "verify-email",
        element: <VerifyEmailPage />,
      },
      {
        path: "email-change-verified",
        element: <EmailChangeVerifiedPage />,
      },
      {
        path: "forgot-password",
        element: <ForgotPasswordPage />,
      },
      {
        path: "reset-password",
        element: <ResetPasswordPage />,
      },
      {
        path: "oauth/callback",
        element: <OAuthCallbackPage />,
      },
    ],
  },
  {
    path: "/admin",
    element: <ProtectedRoute />,
    children: [
      {
        element: <RoleProtectedRoute allowedRoles={["admin"]} />,
        children: [
          {
            element: <AdminLayout />,
            children: [
              { index: true, element: <AdminDashboard /> },
              { path: "users", element: <AdminUsers /> },
              { path: "roles", element: <AdminRoles /> },
              { path: "permissions", element: <AdminPermissions /> },
              { path: "departments", element: <AdminDepartments /> },
              { path: "skills", element: <AdminSkills /> },
              { path: "countries", element: <AdminCountries /> },
              { path: "provinces", element: <AdminProvinces /> },
              { path: "subscriptions", element: <AdminSubscriptions /> },
              { path: "projects", element: <AdminProjectCategories /> },
              { path: "tickets", element: <AdminTickets /> },
              { path: "content", element: <AdminContent /> },
              { path: "reports", element: <AdminReports /> },
              { path: "settings", element: <AdminSettings /> },
            ],
          },
        ],
      },
    ],
  },
  {
    path: "/",
    element: <ProtectedRoute />,
    children: [
      {
        element: <MainLayout />,
        children: [
          { index: true, element: <Navigate to="dashboard" replace /> },
          { path: "dashboard", element: <RoleBasedDashboard /> },
          { path: "profile", element: <ProfessionalProfilePage /> },

          // freelancer
          { path: "projects", element: <ProjectsPage /> },
          { path: "proposals", element: <ProposalsPage /> },
          { path: "proposals/:id/:slug", element: <ProposalDetailsPage /> },

          // employer
          { path: "my-projects", element: <MyProjectsPage /> },

          // shared
          { path: "projects/:id/:slug", element: <ProjectDetailsPage /> },
          { path: "messages", element: <MessagesPage /> },
          { path: "payments", element: <PaymentsPage /> },
          { path: "earnings", element: <EarningsPage /> },
          { path: "contracts", element: <ContractsPage /> },
          { path: "contracts/:id", element: <ContractWorkspacePage /> },

          {
            path: "settings",
            element: <SettingsLayout />,
            children: [
              { index: true, element: <Navigate to="account" replace /> },
              {
                path: "account",
                children: [
                  { index: true, element: <AccountSettings /> },
                  { path: "overview", element: <AccountOverview /> },
                ],
              },
              { path: "security", element: <SecuritySettings /> },
              { path: "notifications", element: <NotificationsSettings /> },
              { path: "privacy", element: <PrivacySettings /> },
              { path: "connections", element: <ConnectedAccountsSettings /> },
              { path: "activity", element: <ActivityLogSettings /> },
            ],
          },
        ],
      },
    ],
  },
]);