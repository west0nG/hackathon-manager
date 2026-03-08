import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types
export interface Account {
  id: string;
  email: string;
  devpost_username: string;
  github_username: string | null;
  status: 'pending' | 'active' | 'in_use' | 'banned' | 'retired';
  created_at: string;
  last_used_at: string | null;
  notes: string | null;
}

export interface Hackathon {
  id: string;
  name: string;
  devpost_url: string;
  start_date: string | null;
  end_date: string | null;
  submission_deadline: string | null;
  status: 'discovered' | 'planned' | 'in_progress' | 'submitted' | 'won' | 'completed' | 'skipped';
  prize_pool: string | null;
  tags: string[] | null;
  requirements: any | null;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  hackathon_id: string | null;
  account_id: string | null;
  name: string;
  tagline: string | null;
  description: string | null;
  github_repo: string | null;
  demo_url: string | null;
  video_url: string | null;
  images: string[] | null;
  tech_stack: string[] | null;
  status: 'draft' | 'ready' | 'submitted' | 'winner' | 'finalist' | 'rejected';
  devpost_submission_url: string | null;
  created_at: string;
  submitted_at: string | null;
  metadata: any | null;
}

export interface Submission {
  id: string;
  project_id: string;
  hackathon_id: string;
  account_id: string;
  submitted_at: string;
  devpost_url: string | null;
  status: string;
  placement: string | null;
  prize_amount: number | null;
  feedback: string | null;
  metadata: any | null;
}
