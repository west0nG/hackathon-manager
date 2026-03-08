#!/usr/bin/env node

/**
 * Semi-automated DevPost account registration assistant
 * Helps guide through the registration process
 * Usage: node register-account.js <account_id>
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(prompt) {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
}

async function main() {
  const accountId = process.argv[2];
  
  if (!accountId) {
    console.error('Usage: node register-account.js <account_id>');
    console.error('Example: node register-account.js 01');
    process.exit(1);
  }
  
  const id = accountId.padStart(2, '0');
  const email = `devpost-${id}@west0n.top`;
  const username = `weston_dev_${id}`;
  
  console.log('\n=== DevPost Account Registration Assistant ===\n');
  console.log(`Account ID: ${id}`);
  console.log(`Email: ${email}`);
  console.log(`Username: ${username}`);
  console.log('\n1. Open DevPost signup page: https://devpost.com/users/register');
  console.log(`2. Enter email: ${email}`);
  console.log(`3. Enter username: ${username}`);
  console.log('4. Generate and enter password (use password manager)');
  console.log('5. Complete registration form\n');
  
  const password = await question('Enter the password you used: ');
  const registered = await question('Registration completed? (y/n): ');
  
  if (registered.toLowerCase() !== 'y') {
    console.log('Registration incomplete. Try again later.');
    rl.close();
    return;
  }
  
  console.log('\n6. Check your Gmail inbox for verification email');
  console.log(`   (Look for email addressed to ${email})`);
  console.log('7. Click verification link\n');
  
  const verified = await question('Email verified? (y/n): ');
  
  const status = verified.toLowerCase() === 'y' ? 'active' : 'pending_verification';
  const timestamp = new Date().toISOString();
  
  // Update CSV
  const csvPath = path.join(__dirname, '..', 'accounts.csv');
  let csvContent = fs.readFileSync(csvPath, 'utf-8');
  
  // Find and update the line
  const lines = csvContent.split('\n');
  const updatedLines = lines.map(line => {
    if (line.startsWith(`${id},`)) {
      return `${id},${email},${username},[REDACTED],west0nG,${status},${timestamp},`;
    }
    return line;
  });
  
  fs.writeFileSync(csvPath, updatedLines.join('\n'));
  
  console.log(`\n✅ Account ${id} registered and saved to CSV`);
  console.log(`   Status: ${status}`);
  
  // Save password to secure file
  const passwordsPath = path.join(__dirname, '..', '.passwords.txt');
  fs.appendFileSync(passwordsPath, `${email},${password}\n`);
  console.log(`   Password saved to .passwords.txt (keep secure!)\n`);
  
  rl.close();
}

main().catch(console.error);
