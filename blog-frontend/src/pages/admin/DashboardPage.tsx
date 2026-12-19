import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="page">
      <h1 className="page__title">Dashboard</h1>
      <p className="page__lead">
        Welcome back, <strong>{user?.name}</strong>.
      </p>

      <div className="dashboard-grid">
        <Link to="/admin/posts" className="dashboard-card">
          <h2>Manage Posts</h2>
          <p>View, edit, or delete your articles.</p>
        </Link>

        <Link to="/admin/posts/new" className="dashboard-card">
          <h2>New Post</h2>
          <p>Write and publish a new article.</p>
        </Link>
        
        <Link to="/admin/comments" className="dashboard-card">
  <h2>Comments</h2>
  <p>Moderate and manage reader comments.</p>
</Link>
      </div>
    </div>
  );
}