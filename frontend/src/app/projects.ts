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
  pinned_at: string | null;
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

export type Likes = Pick<Project, 'likes' | 'liked'>;
export type Pin = Pick<Project, 'pinned_at'>;

export interface WaitingComment {
  id: number;
  project: string;
}

export interface Me {
  user: string | null;
  is_owner: boolean;
}

export interface Answer {
  answer: string;
  project: string | null;
}
