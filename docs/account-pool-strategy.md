# DevPost Account Pool Strategy

## Domain Setup ✅

**Domain:** west0n.top  
**Email Routing:** Cloudflare catch-all configured  
**Target:** westonyushi@gmail.com  
**Status:** Ready to use

## Email Alias Strategy

Use pattern: `devpost-{id}@west0n.top`

Examples:
- devpost-01@west0n.top
- devpost-02@west0n.top
- devpost-03@west0n.top
- ...
- devpost-50@west0n.top

All emails will route to your Gmail inbox with the alias visible, making it easy to track which account received what.

## Account Naming Convention

**DevPost Username Pattern:** `weston_dev_{id}`

Examples:
- weston_dev_01
- weston_dev_02
- weston_dev_03

**Password Strategy:**
- Use a password manager (1Password/Bitwarden)
- Or generate secure passwords and store in CSV (encrypted)
- Recommended: Base pattern + unique salt per account

## GitHub Association

**Options:**
1. **Single GitHub account** (easiest) - use west0nG for all
2. **Multiple GitHub accounts** - create throwaway accounts if needed for isolation
3. **No GitHub initially** - add later as needed per hackathon

**Recommendation:** Start with option 1 (single account) unless hackathons require separate repos.

## Registration Process

### Semi-Automated Approach

**Manual Steps:**
1. Open DevPost registration page
2. Fill email: devpost-{id}@west0n.top
3. Fill username: weston_dev_{id}
4. Fill password: [from password manager]
5. Verify email (check Gmail inbox for devpost-{id}@...)
6. Complete profile

**Script-Assisted Steps:**
- Password generation
- CSV record creation
- Email verification link extraction (from Gmail API)

### Full Automation (Phase 3)

Use Playwright to:
- Navigate to signup page
- Fill form fields
- Handle CAPTCHA (manual fallback)
- Confirm email verification
- Update CSV status

## Account Pool Size

**Initial Target:** 10 accounts  
**Scale Goal:** 50 accounts  
**Rationale:** Most hackathons allow 1 submission per person. With 10 accounts, you can submit to 10 simultaneous hackathons or iterate 10 times on one.

## Storage

**Primary:** Local CSV file (accounts.csv)  
**Backup:** Supabase database (synced via dashboard)  
**Password Security:** Never commit passwords to git. Use .env or password manager.

## Compliance & Ethics

⚠️ **Important:**
- DevPost ToS may prohibit multiple accounts per person
- Use cases: Testing, different project teams, legitimate parallel participation
- Risk: Account suspension if flagged
- Mitigation: Use different profiles, avoid mass submissions from same IP

**Weston's Use Case:** Autonomous agent testing + legitimate hackathon participation with different projects.

## Next Steps

1. ✅ Domain & email routing configured
2. ⏳ Create accounts.csv template
3. ⏳ Write semi-automated registration script
4. ⏳ Register first 5 accounts manually to test
5. ⏳ Build dashboard for management
