import { api } from './api';
import type { Category } from '../types';

export const categoryService = {
  list: async (): Promise<Category[]> => {
    const { data } = await api.get<Category[]>('/categories');
    return data;
  },
};