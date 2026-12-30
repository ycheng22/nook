import { IconName } from './icon';

// What the API sends. The backend has the same names in app/schemas.py.
export interface Project {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  icon: IconName;
  icon_color: string;
  icon_background: string;
  image: string;
  pinned: boolean;
  likes: number;
  liked: boolean;
  comment_count: number;
}

export interface Comment {
  id: number;
  author: string;
  body: string;
  created_at: string;
  pending: boolean;
}

export interface ProjectDetail extends Project {
  body_html: string;
  comments: Comment[];
}
