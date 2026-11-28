import React, { useEffect } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { AuthProvider, useAuth } from './hooks/useAuth';
import { FitTrackDataProvider } from './hooks/useFitTrackData';
import { AppLayout } from './components/layout/AppLayout';
import { PublicNavbar } from './components/layout/PublicNavbar';
import { Footer } from './components/layout/Footer';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { ResetPasswordPage } from './pages/ResetPasswordPage';
import { DashboardPage } from './pages/DashboardPage';
import { ExercisesPage } from './pages/ExercisesPage';
import { ExerciseDetailPage } from './pages/ExerciseDetailPage';
import { PlansPage } from './pages/PlansPage';
import { PlanFormPage } from './pages/PlanFormPage';
import { TrackWorkoutPage } from './pages/TrackWorkoutPage';
import { HistoryPage } from './pages/HistoryPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { ProfilePage } from './pages/ProfilePage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen bg-[#101522] flex items-center justify-center">
        <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF8A24]">
          LOADING FITTRACK...
        </div>
      </div>
    );
  }
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <AppLayout>{children}</AppLayout>;
};

const ExerciseRouteWrapper: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { isAuthenticated } = useAuth();
  if (isAuthenticated) {
    return <AppLayout>{children}</AppLayout>;
  }
  return (
    <div className="min-h-screen bg-[#101522] text-white flex flex-col">
      <PublicNavbar />
      <main className="flex-1 max-w-[1240px] w-full mx-auto px-5 sm:px-8 py-10">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <FitTrackDataProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />

            <Route
              path="/exercises"
              element={
                <ExerciseRouteWrapper>
                  <ExercisesPage />
                </ExerciseRouteWrapper>
              }
            />
            <Route
              path="/exercises/:id"
              element={
                <ExerciseRouteWrapper>
                  <ExerciseDetailPage />
                </ExerciseRouteWrapper>
              }
            />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/plans"
              element={
                <ProtectedRoute>
                  <PlansPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/plans/new"
              element={
                <ProtectedRoute>
                  <PlanFormPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/plans/:id/edit"
              element={
                <ProtectedRoute>
                  <PlanFormPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/track"
              element={
                <ProtectedRoute>
                  <TrackWorkoutPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/history"
              element={
                <ProtectedRoute>
                  <HistoryPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/analytics"
              element={
                <ProtectedRoute>
                  <AnalyticsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </FitTrackDataProvider>
    </AuthProvider>
  );
};

export default App;
