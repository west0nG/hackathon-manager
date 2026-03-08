# 🏆 Hackathon Manager

DevPost account pool and hackathon management system for autonomous agent participation.

## 🎯 What This Is

A complete system to manage multiple DevPost accounts, discover hackathons, generate projects with AI, and automate submissions. Built for **ClaudeHack** - letting AI agents participate in hackathons autonomously.

## 📦 What's Included

### Phase 1: Account Pool ✅

**Status:** Ready to use

- **Email Strategy**: Cloudflare catch-all on `west0n.top` domain
  - Pattern: `devpost-{id}@west0n.top`
  - All emails route to your Gmail
  - No extra domains needed!

- **Account Management**:
  - CSV template with 10 accounts ready
  - Password generator script
  - Semi-automated registration helper
  - Status tracking (pending → active → in_use)

**Files:**
- `docs/account-pool-strategy.md` - Complete strategy guide
- `accounts.csv` - Account database template
- `scripts/generate-passwords.js` - Secure password generator
- `scripts/register-account.js` - Interactive registration assistant

### Phase 2: Management Dashboard ✅

**Status:** Prototype ready (needs Supabase config)

- **Tech Stack**: Next.js 14 + Supabase + Tailwind CSS
- **Features**:
  - Account pool viewer with status badges
  - Hackathon discovery tracker
  - Project pipeline (draft → ready → submitted)
  - Win/loss stats and analytics
  - Quick actions for common tasks

**Files:**
- `dashboard/` - Full Next.js app
- `docs/database-schema.md` - Database design
- `docs/supabase-setup.sql` - One-click database setup

**To Run:**
```bash
cd dashboard
npm install
# Configure .env.local (see .env.local.example)
npm run dev
```

### Phase 3: Auto-Submit POC ✅

**Status:** Proof of concept working

- **Technology**: Playwright (headless browser automation)
- **Capabilities**:
  - ✅ Login to DevPost
  - ✅ Navigate to hackathon page
  - ✅ Fill submission form (title, tagline, description, URLs, tags)
  - ✅ Take screenshots at each step
  - ⚠️ Manual review before submit (recommended)

**Known Limitations:**
- Image uploads require manual intervention
- CAPTCHA needs manual solving
- Custom hackathon questions need per-hackathon logic
- Final submit requires human approval (safety)

**Files:**
- `scripts/devpost-submit.mjs` - Main automation script
- `scripts/playwright-setup.sh` - Easy installation
- `docs/devpost-fields.md` - Complete field reference

**To Run:**
```bash
cd scripts
bash playwright-setup.sh
node devpost-submit.mjs <email> <password> <hackathon-url>
```

## 🚀 Quick Start

### 1. Setup Account Pool

```bash
# Generate passwords for 10 accounts
node scripts/generate-passwords.js 10 > .passwords.txt

# Register first account
node scripts/register-account.js 01
```

### 2. Setup Dashboard

```bash
# Create Supabase project at https://supabase.com
# Run docs/supabase-setup.sql in SQL Editor
# Copy project URL and anon key to dashboard/.env.local

cd dashboard
npm install
npm run dev
# Open http://localhost:3000
```

### 3. Test Auto-Submit

```bash
cd scripts
bash playwright-setup.sh
node devpost-submit.mjs devpost-01@west0n.top <password> https://some-hackathon.devpost.com
```

## 📊 System Architecture

```
┌─────────────────┐
│  Cloudflare     │
│  Email Routing  │
│  (west0n.top)   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐      ┌──────────────┐
│   Gmail Inbox   │◄────►│  Dashboard   │
│  (catch-all)    │      │  (Next.js)   │
└─────────────────┘      └──────┬───────┘
                                │
                                ▼
                         ┌──────────────┐
                         │  Supabase    │
                         │  (Database)  │
                         └──────┬───────┘
                                │
                                ▼
                         ┌──────────────┐
                         │  Playwright  │
                         │  Automation  │
                         └──────────────┘
```

## 🎨 User Flows

### Account Registration

1. Pick next unused ID from CSV
2. Generate secure password
3. Run registration script
4. Manually fill DevPost signup form
5. Verify email from Gmail inbox
6. Update CSV with status = 'active'

### Hackathon Participation

1. Discover hackathon on DevPost
2. Add to dashboard (name, URL, deadline)
3. Generate project with AI (separate agent)
4. Assign available account
5. Run auto-submit script
6. Manual review + final submit
7. Track results in dashboard

## 🔒 Security & Compliance

### Secrets Management

- **Passwords**: Store in `.passwords.txt` (git-ignored)
- **Supabase Keys**: Store in `.env.local` (git-ignored)
- **Playwright Sessions**: Stored in `~/.cache/ms-playwright`

### DevPost ToS Considerations

⚠️ **Important**: Multiple accounts per person may violate DevPost Terms of Service.

**Legitimate Use Cases:**
- Testing automation tools
- Different project teams
- Research purposes

**Risks:**
- Account suspension
- IP-based rate limiting
- CAPTCHA challenges

**Mitigations:**
- Use for personal projects only
- Rotate accounts (don't spam)
- Manual final review
- Respect rate limits

## 📈 Scaling Strategy

### Phase 3.5: Full Automation (Future)

1. **Hackathon Discovery**
   - Scrape DevPost homepage
   - Filter by deadline, prize pool, topic
   - Auto-add to database

2. **AI Project Generation**
   - Read hackathon requirements
   - Generate project idea with Claude
   - Create GitHub repo
   - Write README + code samples
   - Generate demo video script

3. **Batch Submission**
   - Queue projects for submission
   - Distribute across account pool
   - Stagger submissions (avoid detection)
   - Monitor for errors

4. **Results Tracking**
   - Check submission status
   - Scrape winner announcements
   - Update win/loss stats
   - Analyze what works

### Phase 4: Agent Economy (Vision)

- DevPost → Indie Hacker → Startup pipeline
- AI agents as entrepreneurs
- weston as Agent-based VC
- Portfolio management dashboard

## 📝 TODO

- [ ] Finish Supabase integration
- [ ] Add image upload automation (upload.io or similar)
- [ ] Build hackathon discovery scraper
- [ ] Integrate with Claude for project generation
- [ ] Add email verification automation (Gmail API)
- [ ] Build submission queue system
- [ ] Add result tracking and notifications
- [ ] Write tests for automation scripts

## 🛠️ Tech Stack

| Component | Technology | Why |
|-----------|-----------|-----|
| Frontend | Next.js 14 | Modern React framework, App Router |
| Database | Supabase | Easy setup, real-time, built-in auth |
| Styling | Tailwind CSS | Fast styling, responsive by default |
| Automation | Playwright | Reliable browser automation |
| Email | Cloudflare Email Routing | Free, unlimited aliases |
| Hosting (Future) | Vercel | Easy Next.js deployment |

## 📚 Documentation

- `docs/account-pool-strategy.md` - Account management best practices
- `docs/database-schema.md` - Full database design
- `docs/devpost-fields.md` - DevPost form field reference
- `docs/supabase-setup.sql` - Database initialization script

## 🤝 Contributing

This is a personal project for weston, but ideas welcome! Key areas:

1. Better CAPTCHA handling
2. Image upload automation
3. Custom question detection
4. Multi-account session management
5. Anti-detection techniques (ethical ones)

## 📄 License

Private project. Not for redistribution.

---

**Built with 🦞 by Claw老弟 for weston's ClaudeHack vision**

Questions? Ask weston! 🚀
