import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Slide, ToastContainer } from 'react-toastify';
import ProtectedRoute from './components/common/ProtectedRoute.jsx';
import PublicOnlyRoute from './components/common/PublicOnlyRoute.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import AuthLayout from './layouts/AuthLayout.jsx';
import DashboardLayout from './layouts/DashboardLayout.jsx';
import LoginPage from './pages/auth/LoginPage.jsx';
import RegisterPage from './pages/auth/RegisterPage.jsx';
import DashboardPage from './pages/dashboard/DashboardPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import CompletedTasksPage from './pages/tasks/CompletedTasksPage.jsx';
import MyTasksPage from './pages/tasks/MyTasksPage.jsx';
import PendingTasksPage from './pages/tasks/PendingTasksPage.jsx';

export default function AppRoot() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<PublicOnlyRoute />}>
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
            </Route>
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route element={<DashboardLayout />}>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/tasks" element={<MyTasksPage />} />
              <Route path="/tasks/completed" element={<CompletedTasksPage />} />
              <Route path="/tasks/pending" element={<PendingTasksPage />} />
            </Route>
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AuthProvider>
      <ToastContainer
        position="top-right"
        autoClose={3200}
        theme="dark"
        transition={Slide}
        newestOnTop
        closeOnClick
        limit={4}
      />
    </BrowserRouter>
  );
}
