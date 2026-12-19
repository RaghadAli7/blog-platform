export interface User {
  id: number;
  name: string;
  email: string;
  is_admin: boolean;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string | null;
}

export interface Post {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  body: string;
  cover_image: string | null;
  published_at: string | null;
  author: Pick<User, 'id' | 'name'>;
  category: Category | null;
}

export interface Comment {
  id: number;
  body: string;
  status: 'pending' | 'approved' | 'spam';
  user: Pick<User, 'id' | 'name'>;
  post?: { id: number; title: string; slug: string };
  created_at: string;
}
export interface AuthResponse {
  user: User;
  token: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}