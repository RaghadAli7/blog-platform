import { api } from './api';
import type { Comment } from '../types';

export const commentService = {
  list: async (postId: number): Promise<Comment[]> => {
    const { data } = await api.get<Comment[]>(`/posts/${postId}/comments`);
    return data;
  },

  create: async (postId: number, body: string): Promise<Comment> => {
    const { data } = await api.post<Comment>(`/posts/${postId}/comments`, { body });
    return data;
  },

  delete: async (commentId: number): Promise<void> => {
    await api.delete(`/comments/${commentId}`);
  },

  adminList: async (): Promise<Comment[]> => {
    const { data } = await api.get<Comment[]>('/admin/comments');
    return data;
  },

  updateStatus: async (
    commentId: number,
    status: 'pending' | 'approved' | 'spam'
  ): Promise<Comment> => {
    const { data } = await api.patch<Comment>(
      `/admin/comments/${commentId}/status`,
      { status }
    );
    return data;
  },
};