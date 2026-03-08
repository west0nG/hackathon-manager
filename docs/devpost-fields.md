# DevPost Submission Fields

Documentation of required and optional fields for DevPost hackathon submissions.

## Core Fields

### Required

| Field | HTML Name | Type | Description | Example |
|-------|-----------|------|-------------|---------|
| Project Title | `project[title]` | text | Name of your project | "AI Code Assistant" |
| Tagline | `project[tagline]` | text | One-line description | "Write code faster with AI" |
| Description | `project[description]` | textarea | Full project description | "This project uses..." |

### Optional

| Field | HTML Name | Type | Description | Example |
|-------|-----------|------|-------------|---------|
| Video URL | `project[software_video_url]` | text | YouTube/Vimeo demo | https://youtube.com/... |
| Demo URL | `project[software_url]` | text | Live demo link | https://demo.example.com |
| GitHub Repo | `project[software_repository_url]` | text | Source code | https://github.com/user/repo |

## Media

### Images

- **Gallery Images**: Upload screenshots/mockups
- **Max Size**: Usually 5MB per image
- **Recommended**: 3-5 high-quality screenshots
- **Format**: PNG or JPG
- **Aspect Ratio**: 16:9 recommended

### Video

- **Platforms**: YouTube, Vimeo, Loom
- **Length**: 1-3 minutes recommended
- **Required by some hackathons**

## Technology/Tags

- **Built With**: Select from predefined list or add custom
- **Common Tags**: JavaScript, Python, React, Node.js, AI/ML, OpenAI
- **Max Tags**: Usually 5-10
- **Format**: Comma-separated or tag picker

## Team Members

- **Automatic**: If using DevPost accounts
- **Manual Add**: Email invitation or username search
- **Permissions**: Team lead vs. member

## Prizes/Tracks

- **Prize Categories**: Select which prizes you're competing for
- **Sponsor Challenges**: Opt-in to specific sponsor tracks
- **Multiple Selection**: Can compete for multiple prizes

## Hackathon-Specific Fields

Some hackathons add custom questions:

### Common Custom Fields

| Question Type | Example |
|---------------|---------|
| Text Input | "What inspired your project?" |
| Dropdown | "Which track are you submitting to?" |
| Checkbox | "Did you use Sponsor X's API?" |
| File Upload | "Upload your pitch deck" |
| Agreement | "I confirm this was built during the hackathon" |

### Example Custom Questions

1. **"How did you use [Sponsor]'s technology?"**
   - Type: Textarea
   - Required: Yes (for sponsor prize)

2. **"Target audience for your project?"**
   - Type: Text
   - Optional

3. **"Upload pitch deck (PDF)"**
   - Type: File
   - Max Size: 10MB
   - Format: PDF

## Automation Challenges

### Can Automate

✅ Text fields (title, tagline, description)  
✅ URL fields (video, demo, repo)  
✅ Tag selection (if using API or predictable selectors)  
✅ Dropdown selections (known values)

### Requires Manual

⚠️ Image uploads (file selection dialog)  
⚠️ CAPTCHA (if present)  
⚠️ Custom questions (vary per hackathon)  
⚠️ Final review and submit button

### Cannot Automate (Without Risk)

❌ Email verification (separate inbox)  
❌ SMS verification  
❌ OAuth connections (GitHub, Twitter)  
❌ Terms acceptance checkbox (legal review recommended)

## Playwright Selectors

### Login

```javascript
await page.fill('input[name="user[email]"]', email);
await page.fill('input[name="user[password]"]', password);
await page.click('button[type="submit"]');
```

### Submission Form

```javascript
// Title
await page.fill('input[name="project[title]"]', 'Project Name');

// Tagline
await page.fill('input[name="project[tagline]"]', 'One-liner');

// Description
await page.fill('textarea[name="project[description]"]', 'Full description...');

// Video
await page.fill('input[name="project[software_video_url]"]', 'https://...');

// Demo
await page.fill('input[name="project[software_url]"]', 'https://...');

// GitHub
await page.fill('input[name="project[software_repository_url]"]', 'https://github.com/...');

// Tags (dynamic, use placeholder or label text)
const tagInput = page.locator('input[placeholder*="tag"]');
await tagInput.fill('JavaScript');
await tagInput.press('Enter');
```

### Submit Button

```javascript
// Find submit button (varies per hackathon)
const submitButton = page.locator('button:has-text("Submit"), input[value="Submit"]');
await submitButton.click();
```

## Best Practices

1. **Screenshot Every Step**: Helps debug failures
2. **Headless = False** (for POC): See what's happening
3. **SlowMo**: Add delays to avoid rate limits
4. **Error Handling**: Catch and log failures
5. **Manual Review**: Always review before final submit
6. **Test on Closed Hackathons**: Practice without risk

## Rate Limits

- **DevPost**: Unknown official limits
- **Recommendation**: Max 1 submission per 5 minutes
- **IP-based**: Use proxies for scale
- **Account-based**: Rotate accounts

## Compliance

⚠️ **Important**: Automated submissions may violate DevPost ToS. Use responsibly:
- For testing purposes
- With permission
- For legitimate projects
- Not for spam or fraud
