# Database Schema - Hackathon Manager

## Tables

### accounts
Stores DevPost account pool

```sql
CREATE TABLE accounts (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  devpost_username TEXT UNIQUE NOT NULL,
  github_username TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT NOW(),
  last_used_at TIMESTAMP,
  notes TEXT
);

-- Indexes
CREATE INDEX idx_accounts_status ON accounts(status);
CREATE INDEX idx_accounts_email ON accounts(email);
```

**Status values:**
- `pending` - Created but not registered
- `active` - Registered and verified
- `in_use` - Currently assigned to a hackathon
- `banned` - Account suspended by DevPost
- `retired` - No longer in use

---

### hackathons
Tracks hackathons to participate in

```sql
CREATE TABLE hackathons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  devpost_url TEXT UNIQUE NOT NULL,
  start_date TIMESTAMP,
  end_date TIMESTAMP,
  submission_deadline TIMESTAMP,
  status TEXT NOT NULL DEFAULT 'discovered',
  prize_pool TEXT,
  tags TEXT[],
  requirements JSONB,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_hackathons_status ON hackathons(status);
CREATE INDEX idx_hackathons_deadline ON hackathons(submission_deadline);
```

**Status values:**
- `discovered` - Found but not reviewed
- `planned` - Scheduled to participate
- `in_progress` - Actively working on submission
- `submitted` - Submission complete
- `won` - Placed/won prize
- `completed` - Finished, no prize
- `skipped` - Decided not to participate

---

### projects
AI-generated projects for hackathons

```sql
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  hackathon_id UUID REFERENCES hackathons(id),
  account_id TEXT REFERENCES accounts(id),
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
  created_at TIMESTAMP DEFAULT NOW(),
  submitted_at TIMESTAMP,
  metadata JSONB
);

-- Indexes
CREATE INDEX idx_projects_hackathon ON projects(hackathon_id);
CREATE INDEX idx_projects_account ON projects(account_id);
CREATE INDEX idx_projects_status ON projects(status);
```

**Status values:**
- `draft` - Generated but not complete
- `ready` - Ready to submit
- `submitted` - Submitted to DevPost
- `winner` - Won a prize
- `finalist` - Made it to finals
- `rejected` - Did not place

---

### submissions
Tracks submission attempts and results

```sql
CREATE TABLE submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects(id),
  hackathon_id UUID REFERENCES hackathons(id),
  account_id TEXT REFERENCES accounts(id),
  submitted_at TIMESTAMP DEFAULT NOW(),
  devpost_url TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  placement TEXT,
  prize_amount DECIMAL,
  feedback TEXT,
  metadata JSONB
);

-- Indexes
CREATE INDEX idx_submissions_project ON submissions(project_id);
CREATE INDEX idx_submissions_hackathon ON submissions(hackathon_id);
CREATE INDEX idx_submissions_status ON submissions(status);
```

---

### automation_logs
Logs for automation runs (agent activity)

```sql
CREATE TABLE automation_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  action TEXT NOT NULL,
  target_type TEXT,
  target_id TEXT,
  status TEXT NOT NULL,
  message TEXT,
  error TEXT,
  metadata JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_logs_created ON automation_logs(created_at DESC);
CREATE INDEX idx_logs_action ON automation_logs(action);
CREATE INDEX idx_logs_status ON automation_logs(status);
```

---

## Relationships

```
hackathons (1) ──→ (N) projects
accounts (1) ──→ (N) projects
projects (1) ──→ (N) submissions
```

---

## Initial Data

### accounts
Import from `accounts.csv`

### hackathons
Seed with upcoming hackathons from DevPost discovery

---

## Queries

### Get available account
```sql
SELECT * FROM accounts 
WHERE status = 'active' 
  AND id NOT IN (
    SELECT account_id FROM projects 
    WHERE hackathon_id = $1 AND status IN ('ready', 'submitted')
  )
LIMIT 1;
```

### Get upcoming hackathons
```sql
SELECT * FROM hackathons 
WHERE status IN ('discovered', 'planned')
  AND submission_deadline > NOW()
ORDER BY submission_deadline ASC;
```

### Get submission success rate
```sql
SELECT 
  COUNT(*) as total,
  SUM(CASE WHEN status IN ('winner', 'finalist') THEN 1 ELSE 0 END) as wins,
  ROUND(SUM(CASE WHEN status IN ('winner', 'finalist') THEN 1 ELSE 0 END)::DECIMAL / COUNT(*) * 100, 2) as win_rate
FROM submissions;
```
