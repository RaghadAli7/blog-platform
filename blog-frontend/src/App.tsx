import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Layout } from './components/Layout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { CookieConsent } from './components/CookieConsent';
import { HomePage } from './pages/HomePage';
import { PostDetailPage } from './pages/PostDetailPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { DashboardPage } from './pages/admin/DashboardPage';
import { PostListPage } from './pages/admin/PostListPage';
import { PostFormPage } from './pages/admin/PostFormPage';
import { CommentsListPage } from './pages/admin/CommentsListPage';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/posts/:slug" element={<PostDetailPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/privacy" element={<PrivacyPolicyPage />} />

            <Route element={<ProtectedRoute />}>
              <Route path="/admin" element={<DashboardPage />} />
              <Route path="/admin/posts" element={<PostListPage />} />
              <Route path="/admin/posts/new" element={<PostFormPage />} />
              <Route path="/admin/posts/:id/edit" element={<PostFormPage />} />
              <Route path="/admin/comments" element={<CommentsListPage />} />
            </Route>
          </Routes>
        </Layout>
        <CookieConsent />
      </AuthProvider>
    </BrowserRouter>
  );
}