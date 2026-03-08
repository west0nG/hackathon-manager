#!/usr/bin/env node

/**
 * DevPost Automated Submission POC
 * Usage: node devpost-submit.mjs <account_email> <account_password> <hackathon_url>
 */

import { chromium } from 'playwright';
import * as fs from 'fs';
import * as path from 'path';

const DEVPOST_LOGIN_URL = 'https://devpost.com/users/sign_in';

async function login(page, email, password) {
  console.log('🔑 Logging in to DevPost...');
  
  await page.goto(DEVPOST_LOGIN_URL);
  await page.waitForLoadState('networkidle');
  
  // Fill login form
  await page.fill('input[name="user[email]"]', email);
  await page.fill('input[name="user[password]"]', password);
  
  // Click sign in button
  await page.click('button[type="submit"]');
  
  // Wait for navigation
  await page.waitForNavigation({ waitUntil: 'networkidle' });
  
  console.log('✅ Login successful');
}

async function navigateToHackathon(page, hackathonUrl) {
  console.log(`🏆 Navigating to hackathon: ${hackathonUrl}`);
  
  await page.goto(hackathonUrl);
  await page.waitForLoadState('networkidle');
  
  // Look for "Enter this hackathon" or "Submit project" button
  const enterButton = await page.locator('a:has-text("Enter"), a:has-text("Submit")').first();
  
  if (await enterButton.isVisible()) {
    await enterButton.click();
    await page.waitForLoadState('networkidle');
    console.log('✅ Clicked enter/submit button');
  } else {
    console.log('⚠️  Could not find enter button - may already be entered or submission form not available');
  }
}

async function fillSubmissionForm(page, projectData) {
  console.log('📝 Filling submission form...');
  
  // Wait for form to load
  await page.waitForSelector('form', { timeout: 10000 });
  
  // Common DevPost submission fields
  const fields = {
    'input[name="project[title]"]': projectData.name,
    'input[name="project[tagline]"]': projectData.tagline,
    'textarea[name="project[description]"]': projectData.description,
    'input[name="project[software_video_url]"]': projectData.videoUrl,
    'input[name="project[software_url]"]': projectData.demoUrl,
    'input[name="project[software_repository_url]"]': projectData.githubRepo,
  };
  
  // Fill each field if it exists
  for (const [selector, value] of Object.entries(fields)) {
    if (value) {
      const field = page.locator(selector);
      if (await field.count() > 0) {
        await field.fill(value);
        console.log(`  ✓ Filled ${selector.match(/\[([^\]]+)\]/)?.[1]}`);
      }
    }
  }
  
  // Tags/Tech Stack
  if (projectData.techStack && projectData.techStack.length > 0) {
    const tagInput = page.locator('input[placeholder*="tag"], input[placeholder*="tech"]').first();
    if (await tagInput.count() > 0) {
      for (const tag of projectData.techStack) {
        await tagInput.fill(tag);
        await tagInput.press('Enter');
        await page.waitForTimeout(500);
      }
      console.log(`  ✓ Added ${projectData.techStack.length} tags`);
    }
  }
  
  console.log('✅ Form filled (review before submitting)');
}

async function takeScreenshot(page, filename) {
  const screenshotPath = path.join(process.cwd(), 'screenshots', filename);
  await fs.promises.mkdir(path.dirname(screenshotPath), { recursive: true });
  await page.screenshot({ path: screenshotPath, fullPage: true });
  console.log(`📸 Screenshot saved: ${screenshotPath}`);
}

async function main() {
  const [email, password, hackathonUrl] = process.argv.slice(2);
  
  if (!email || !password || !hackathonUrl) {
    console.error('Usage: node devpost-submit.mjs <email> <password> <hackathon_url>');
    process.exit(1);
  }
  
  // Sample project data (in production, this would come from database)
  const projectData = {
    name: 'AI-Powered DevTools',
    tagline: 'Revolutionizing developer experience with AI',
    description: `This project uses cutting-edge AI to help developers write better code faster.
    
Features:
- Intelligent code completion
- Automated testing
- Performance optimization
- Security scanning

Built with love during this hackathon!`,
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    demoUrl: 'https://demo.example.com',
    githubRepo: 'https://github.com/west0nG/ai-devtools',
    techStack: ['JavaScript', 'Node.js', 'AI/ML', 'OpenAI'],
  };
  
  console.log('🚀 Starting DevPost Automation POC\n');
  
  const browser = await chromium.launch({
    headless: false, // Set to true for production
    slowMo: 500, // Slow down for debugging
  });
  
  try {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 720 },
    });
    
    const page = await context.newPage();
    
    // Step 1: Login
    await login(page, email, password);
    await takeScreenshot(page, 'step1-logged-in.png');
    
    // Step 2: Navigate to hackathon
    await navigateToHackathon(page, hackathonUrl);
    await takeScreenshot(page, 'step2-hackathon-page.png');
    
    // Step 3: Fill submission form
    await fillSubmissionForm(page, projectData);
    await takeScreenshot(page, 'step3-form-filled.png');
    
    console.log('\n⚠️  Manual review required:');
    console.log('1. Check the form is filled correctly');
    console.log('2. Upload images if needed');
    console.log('3. Review terms and conditions');
    console.log('4. Click submit when ready\n');
    
    console.log('Browser will remain open for manual review...');
    console.log('Press Ctrl+C when done.');
    
    // Keep browser open for manual review
    await new Promise(() => {});
    
  } catch (error) {
    console.error('❌ Error during automation:', error);
    await takeScreenshot(page, 'error.png');
  } finally {
    // Don't auto-close in POC mode
    // await browser.close();
  }
}

main().catch(console.error);
