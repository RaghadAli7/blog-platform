import { api } from './api';
import type { PaginatedResponse, Post } from '../types';

export interface PostPayload {
  title: string;
  slug: string;
  excerpt?: string | null;
  body: string;
  category_id?: number | null;
  cover_image?: string | null;
  published_at?: string | null;
}

export const postService = {
  list: async (page = 1): Promise<PaginatedResponse<Post>> => {
    const { data } = await api.get<PaginatedResponse<Post>>('/posts', {
      params: { page },
    });
    return data;
  },

  get: async (slug: string): Promise<Post> => {
    const { data } = await api.get<Post>(`/posts/${slug}`);
    return data;
  },

  create: async (payload: PostPayload): Promise<Post> => {
    const { data } = await api.post<Post>('/posts', payload);
    return data;
  },

  update: async (id: number, payload: PostPayload): Promise<Post> => {
    const { data } = await api.put<Post>(`/posts/${id}`, payload);
    return data;
  },

  remove: async (id: number): Promise<void> => {
    await api.delete(`/posts/${id}`);
  },
};