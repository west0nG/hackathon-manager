-- Hackathon Manager - Supabase Setup
-- Run this in Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- accounts table
CREATE TABLE accounts (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  devpost_username TEXT UNIQUE NOT NULL,
  github_username TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_used_at TIMESTAMP WITH TIME ZONE,
  notes TEXT,
  CONSTRAINT valid_status CHECK (status IN ('pending', 'active', 'in_use', 'banned', 'retired'))
);

CREATE INDEX idx_accounts_status ON accounts(status);
CREATE INDEX idx_accounts_email ON accounts(email);

-- hackathons table
CREATE TABLE hackathons (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  devpost_url TEXT UNIQUE NOT NULL,
  start_date TIMESTAMP WITH TIME ZONE,
  end_date TIMESTAMP WITH TIME ZONE,
  submission_deadline TIMESTAMP WITH TIME ZONE,
  status TEXT NOT NULL DEFAULT 'discovered',
  prize_pool TEXT,
  tags TEXT[],
  requirements JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  CONSTRAINT valid_status CHECK (status IN ('discovered', 'planned', 'in_progress', 'submitted', 'won', 'completed', 'skipped'))
);

CREATE INDEX idx_hackathons_status ON hackathons(status);
CREATE INDEX idx_hackathons_deadline ON hackathons(submission_deadline);

-- projects table
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  hackathon_id UUID REFERENCES hackathons(id) ON DELETE SET NULL,
  account_id TEXT REFERENCES accounts(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  tagline TEXT,
  description TEXT,
  github_repo TEXT,
  demo_url TEXT,
  video_url TEXT,
  images TEXT[],
  tech_stack TEXT[],
  status TEXT NOT NULL DEFAULT 'draft',
  devpost_submission_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  submitted_at TIMESTAMP WITH TIME ZONE,
  metadata JSONB,
  CONSTRAINT valid_status CHECK (status IN ('draft', 'ready', 'submitted', 'winner', 'finalist', 'rejected'))
);

CREATE INDEX idx_projects_hackathon ON projects(hackathon_id);
CREATE INDEX idx_projects_account ON projects(account_id);
CREATE INDEX idx_projects_status ON projects(status);

-- submissions table
CREATE TABLE submissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  hackathon_id UUID REFERENCES hackathons(id) ON DELETE CASCADE,
  account_id TEXT REFERENCES accounts(id) ON DELETE SET NULL,
  submitted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  devpost_url TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  placement TEXT,
  prize_amount DECIMAL,
  feedback TEXT,
  metadata JSONB
);

CREATE INDEX idx_submissions_project ON submissions(project_id);
CREATE INDEX idx_submissions_hackathon ON submissions(hackathon_id);
CREATE INDEX idx_submissions_status ON submissions(status);

-- automation_logs table
CREATE TABLE automation_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  action TEXT NOT NULL,
  target_type TEXT,
  target_id TEXT,
  status TEXT NOT NULL,
  message TEXT,
  error TEXT,
  metadata JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_logs_created ON automation_logs(created_at DESC);
CREATE INDEX idx_logs_action ON automation_logs(action);
CREATE INDEX idx_logs_status ON automation_logs(status);

-- Enable Row Level Security (RLS)
ALTER TABLE accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE hackathons ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE automation_logs ENABLE ROW LEVEL SECURITY;

-- Create policies (allow all for now - adjust based on your auth setup)
CREATE POLICY "Enable all access for accounts" ON accounts FOR ALL USING (true);
CREATE POLICY "Enable all access for hackathons" ON hackathons FOR ALL USING (true);
CREATE POLICY "Enable all access for projects" ON projects FOR ALL USING (true);
CREATE POLICY "Enable all access for submissions" ON submissions FOR ALL USING (true);
CREATE POLICY "Enable all access for automation_logs" ON automation_logs FOR ALL USING (true);

-- Sample data
INSERT INTO accounts (id, email, devpost_username, github_username, status)
VALUES 
  ('01', 'devpost-01@west0n.top', 'weston_dev_01', 'west0nG', 'pending'),
  ('02', 'devpost-02@west0n.top', 'weston_dev_02', 'west0nG', 'pending'),
  ('03', 'devpost-03@west0n.top', 'weston_dev_03', 'west0nG', 'pending');

-- Insert a sample hackathon
INSERT INTO hackathons (name, devpost_url, submission_deadline, status, prize_pool)
VALUES (
  'AI Hackathon 2026',
  'https://ai-hackathon-2026.devpost.com',
  '2026-04-15 23:59:00+00',
  'discovered',
  '$10,000'
);
