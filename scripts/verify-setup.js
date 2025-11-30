#!/usr/bin/env node

/**
 * Setup Verification Script
 *
 * Verifies that the portfolio website is ready for testing
 * and all testing infrastructure is in place.
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🔍 Verifying Portfolio Testing Setup...\n');

const checks = [];

// Check Node.js version
function checkNodeVersion() {
  const version = process.version;
  const major = parseInt(version.slice(1).split('.')[0]);

  if (major >= 18) {
    checks.push({ name: 'Node.js version', status: 'pass', detail: version });
  } else {
    checks.push({ name: 'Node.js version', status: 'fail', detail: `${version} (requires 18+)` });
  }
}

// Check if npm is available
function checkNpm() {
  try {
    const version = execSync('npm --version', { encoding: 'utf8' }).trim();
    checks.push({ name: 'npm', status: 'pass', detail: version });
  } catch (error) {
    checks.push({ name: 'npm', status: 'fail', detail: 'Not found' });
  }
}

// Check if project dependencies are installed
function checkDependencies() {
  const nodeModulesPath = path.join(__dirname, '../node_modules');

  if (fs.existsSync(nodeModulesPath)) {
    checks.push({ name: 'Dependencies installed', status: 'pass', detail: 'node_modules exists' });
  } else {
    checks.push({ name: 'Dependencies installed', status: 'fail', detail: 'Run npm install' });
  }
}

// Check if testing scripts exist
function checkTestingScripts() {
  const scripts = [
    'test-performance.html',
    'lighthouse-test.js',
    'test-responsive.js',
    'test-accessibility.js',
    'README.md',
  ];

  let allExist = true;
  const missing = [];

  scripts.forEach(script => {
    const scriptPath = path.join(__dirname, script);
    if (!fs.existsSync(scriptPath)) {
      allExist = false;
      missing.push(script);
    }
  });

  if (allExist) {
    checks.push({
      name: 'Testing scripts',
      status: 'pass',
      detail: `${scripts.length} scripts found`,
    });
  } else {
    checks.push({
      name: 'Testing scripts',
      status: 'fail',
      detail: `Missing: ${missing.join(', ')}`,
    });
  }
}

// Check if documentation exists
function checkDocumentation() {
  const docs = [
    'TESTING_CHECKLIST.md',
    'BROWSER_TESTING_GUIDE.md',
    'QUICK_TEST_GUIDE.md',
    'TEST_REPORT_TEMPLATE.md',
    'TESTING_IMPLEMENTATION_SUMMARY.md',
  ];

  let allExist = true;
  const missing = [];

  docs.forEach(doc => {
    const docPath = path.join(__dirname, '..', doc);
    if (!fs.existsSync(docPath)) {
      allExist = false;
      missing.push(doc);
    }
  });

  if (allExist) {
    checks.push({
      name: 'Documentation',
      status: 'pass',
      detail: `${docs.length} documents found`,
    });
  } else {
    checks.push({
      name: 'Documentation',
      status: 'fail',
      detail: `Missing: ${missing.join(', ')}`,
    });
  }
}

// Check if source files exist
function checkSourceFiles() {
  const files = ['src/App.tsx', 'src/main.tsx', 'package.json', 'vite.config.ts', 'index.html'];

  let allExist = true;
  const missing = [];

  files.forEach(file => {
    const filePath = path.join(__dirname, '..', file);
    if (!fs.existsSync(filePath)) {
      allExist = false;
      missing.push(file);
    }
  });

  if (allExist) {
    checks.push({ name: 'Source files', status: 'pass', detail: 'Core files exist' });
  } else {
    checks.push({ name: 'Source files', status: 'fail', detail: `Missing: ${missing.join(', ')}` });
  }
}

// Check if package.json has test scripts
function checkPackageScripts() {
  const packagePath = path.join(__dirname, '..', 'package.json');

  try {
    const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
    const scripts = packageJson.scripts || {};

    const requiredScripts = ['test:lighthouse', 'test:responsive', 'test:a11y', 'test:all'];
    const missingScripts = requiredScripts.filter(script => !scripts[script]);

    if (missingScripts.length === 0) {
      checks.push({ name: 'npm test scripts', status: 'pass', detail: 'All scripts configured' });
    } else {
      checks.push({
        name: 'npm test scripts',
        status: 'fail',
        detail: `Missing: ${missingScripts.join(', ')}`,
      });
    }
  } catch (error) {
    checks.push({ name: 'npm test scripts', status: 'fail', detail: 'Cannot read package.json' });
  }
}

// Check if Lighthouse is installed (optional)
function checkLighthouse() {
  try {
    execSync('lighthouse --version', { encoding: 'utf8', stdio: 'pipe' });
    checks.push({ name: 'Lighthouse (optional)', status: 'pass', detail: 'Installed globally' });
  } catch (error) {
    checks.push({
      name: 'Lighthouse (optional)',
      status: 'warn',
      detail: 'Not installed (npm install -g lighthouse)',
    });
  }
}

// Check if dev dependencies are installed (optional)
function checkDevDependencies() {
  const packagePath = path.join(__dirname, '..', 'package.json');

  try {
    const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
    const devDeps = packageJson.devDependencies || {};

    const optionalDeps = ['puppeteer', '@axe-core/puppeteer'];
    const installed = optionalDeps.filter(dep => devDeps[dep]);
    const missing = optionalDeps.filter(dep => !devDeps[dep]);

    if (missing.length === 0) {
      checks.push({
        name: 'Test dependencies (optional)',
        status: 'pass',
        detail: 'All installed',
      });
    } else {
      checks.push({
        name: 'Test dependencies (optional)',
        status: 'warn',
        detail: `Missing: ${missing.join(', ')}`,
      });
    }
  } catch (error) {
    checks.push({ name: 'Test dependencies (optional)', status: 'warn', detail: 'Cannot verify' });
  }
}

// Check if build works
function checkBuild() {
  try {
    console.log('  Testing build... (this may take a moment)');
    execSync('npm run build', { encoding: 'utf8', stdio: 'pipe' });
    checks.push({ name: 'Build process', status: 'pass', detail: 'Build successful' });
  } catch (error) {
    checks.push({ name: 'Build process', status: 'fail', detail: 'Build failed' });
  }
}

// Run all checks
checkNodeVersion();
checkNpm();
checkDependencies();
checkTestingScripts();
checkDocumentation();
checkSourceFiles();
checkPackageScripts();
checkLighthouse();
checkDevDependencies();
checkBuild();

// Display results
console.log('═'.repeat(80));
console.log('VERIFICATION RESULTS');
console.log('═'.repeat(80) + '\n');

let passCount = 0;
let failCount = 0;
let warnCount = 0;

checks.forEach(check => {
  let icon = '';
  let color = '';

  if (check.status === 'pass') {
    icon = '✅';
    passCount++;
  } else if (check.status === 'fail') {
    icon = '❌';
    failCount++;
  } else if (check.status === 'warn') {
    icon = '⚠️ ';
    warnCount++;
  }

  console.log(`${icon} ${check.name}`);
  console.log(`   ${check.detail}\n`);
});

console.log('═'.repeat(80));
console.log(`\nSummary: ${passCount} passed, ${failCount} failed, ${warnCount} warnings\n`);

// Recommendations
if (failCount > 0) {
  console.log('❌ SETUP INCOMPLETE\n');
  console.log('Please fix the failed checks before running tests.\n');

  console.log('Common fixes:');
  console.log('  - Run: npm install');
  console.log('  - Check Node.js version (requires 18+)');
  console.log('  - Verify all files are present');
  console.log('  - Check for build errors\n');

  process.exit(1);
} else if (warnCount > 0) {
  console.log('⚠️  SETUP COMPLETE (with warnings)\n');
  console.log('Core setup is complete. Optional dependencies can be installed for full testing:\n');

  console.log('Optional installations:');
  console.log('  - Lighthouse: npm install -g lighthouse');
  console.log('  - Puppeteer: npm install --save-dev puppeteer');
  console.log('  - Axe: npm install --save-dev @axe-core/puppeteer\n');

  console.log('You can still run manual tests and some automated tests.\n');

  process.exit(0);
} else {
  console.log('✅ SETUP COMPLETE\n');
  console.log('All checks passed! You are ready to run tests.\n');

  console.log('Next steps:');
  console.log('  1. Start dev server: npm run dev');
  console.log('  2. Run tests: npm run test:all');
  console.log('  3. Or open: scripts/test-performance.html\n');

  console.log('Documentation:');
  console.log('  - Quick start: QUICK_TEST_GUIDE.md');
  console.log('  - Detailed guide: BROWSER_TESTING_GUIDE.md');
  console.log('  - Checklist: TESTING_CHECKLIST.md\n');

  process.exit(0);
}
