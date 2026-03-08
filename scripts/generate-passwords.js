#!/usr/bin/env node

/**
 * Generate secure passwords for DevPost accounts
 * Usage: node generate-passwords.js [count]
 */

const crypto = require('crypto');

function generatePassword(length = 16) {
  const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';
  let password = '';
  const randomBytes = crypto.randomBytes(length);
  
  for (let i = 0; i < length; i++) {
    password += charset[randomBytes[i] % charset.length];
  }
  
  // Ensure at least one of each type
  if (!/[a-z]/.test(password)) password = password.slice(0, -1) + 'a';
  if (!/[A-Z]/.test(password)) password = password.slice(0, -1) + 'A';
  if (!/[0-9]/.test(password)) password = password.slice(0, -1) + '1';
  if (!/[!@#$%^&*]/.test(password)) password = password.slice(0, -1) + '!';
  
  return password;
}

const count = parseInt(process.argv[2]) || 10;

console.log('# DevPost Account Passwords');
console.log('# KEEP THIS FILE SECURE - DO NOT COMMIT TO GIT\n');

for (let i = 1; i <= count; i++) {
  const id = i.toString().padStart(2, '0');
  const password = generatePassword();
  console.log(`devpost-${id}@west0n.top,weston_dev_${id},${password}`);
}
