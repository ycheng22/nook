import { IconName } from './icon';

// What the API sends. The names are the ones in API.md.
export interface Project {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  image: string;
  icon: IconName;
  icon_color: string;
  icon_background: string;
  pinned: boolean;
  likes: number;
  liked: boolean;
}

export interface Comment {
  author: string;
  body: string;
}

export interface ProjectDetail extends Project {
  body: string;
  comments: Comment[];
}

export type Likes = Pick<Project, 'likes' | 'liked'>;

export interface Answer {
  answer: string;
  project: string | null;
}
