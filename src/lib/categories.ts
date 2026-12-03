import type { Post } from './posts';

export type Category = Post['data']['category'];

/** Display label and icon (24×24 stroke SVG paths) for each post category. */
export const categories: Record<Category, { label: string; icon: string }> = {
  tech: { label: 'Tech', icon: 'M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16' },
  tips: { label: 'Tips', icon: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z' },
  hobby: { label: 'Hobby', icon: 'M6 3h8a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM19 6v13a2 2 0 0 1-2 2H9M10 8.5l1.5 3-1.5 3-1.5-3z' },
  life: { label: 'Life', icon: 'M5 20c0-9 6-15 15-15 0 9-6 15-15 15zM5 20l9-9' },
};

export const categoryKeys = Object.keys(categories) as Category[];
