#!/usr/bin/env node

/**
 * Lighthouse Performance Testing Script
 *
 * This script runs Lighthouse audits on the portfolio website
 * and generates a report with performance, accessibility, best practices, and SEO scores.
 *
 * Usage:
 * 1. Install lighthouse: npm install -g lighthouse
 * 2. Start the dev server: npm run dev
 * 3. Run this script: node scripts/lighthouse-test.js
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const URL = process.env.TEST_URL || 'http://localhost:5173';
const OUTPUT_DIR = path.join(__dirname, '../lighthouse-reports');

// Ensure output directory exists
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

console.log('🚀 Starting Lighthouse Performance Tests...\n');
console.log(`Testing URL: ${URL}\n`);

// Test configurations
const tests = [
  {
    name: 'Desktop',
    preset: 'desktop',
    formFactor: 'desktop',
  },
  {
    name: 'Mobile',
    preset: 'mobile',
    formFactor: 'mobile',
  },
];

const results = [];

tests.forEach(test => {
  console.log(`\n📊 Running ${test.name} test...`);

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const outputPath = path.join(OUTPUT_DIR, `lighthouse-${test.formFactor}-${timestamp}.html`);
  const jsonPath = path.join(OUTPUT_DIR, `lighthouse-${test.formFactor}-${timestamp}.json`);

  try {
    // Run Lighthouse
    const command = `lighthouse ${URL} \
      --preset=${test.preset} \
      --output=html \
      --output=json \
      --output-path=${outputPath.replace('.html', '')} \
      --chrome-flags="--headless" \
      --quiet`;

    execSync(command, { stdio: 'inherit' });

    // Read JSON results
    const jsonData = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
    const categories = jsonData.categories;

    const result = {
      name: test.name,
      performance: Math.round(categories.performance.score * 100),
      accessibility: Math.round(categories.accessibility.score * 100),
      bestPractices: Math.round(categories['best-practices'].score * 100),
      seo: Math.round(categories.seo.score * 100),
      metrics: {
        fcp: jsonData.audits['first-contentful-paint'].displayValue,
        lcp: jsonData.audits['largest-contentful-paint'].displayValue,
        tti: jsonData.audits['interactive'].displayValue,
        cls: jsonData.audits['cumulative-layout-shift'].displayValue,
        tbt: jsonData.audits['total-blocking-time'].displayValue,
        si: jsonData.audits['speed-index'].displayValue,
      },
      reportPath: outputPath,
    };

    results.push(result);

    console.log(`\n✅ ${test.name} Test Complete:`);
    console.log(`   Performance: ${result.performance}/100`);
    console.log(`   Accessibility: ${result.accessibility}/100`);
    console.log(`   Best Practices: ${result.bestPractices}/100`);
    console.log(`   SEO: ${result.seo}/100`);
    console.log(`   Report: ${outputPath}`);
  } catch (error) {
    console.error(`\n❌ ${test.name} test failed:`, error.message);
  }
});

// Generate summary report
console.log('\n\n📋 Test Summary\n');
console.log('═'.repeat(80));

results.forEach(result => {
  console.log(`\n${result.name}:`);
  console.log(`  Performance:    ${getScoreEmoji(result.performance)} ${result.performance}/100`);
  console.log(
    `  Accessibility:  ${getScoreEmoji(result.accessibility)} ${result.accessibility}/100`
  );
  console.log(
    `  Best Practices: ${getScoreEmoji(result.bestPractices)} ${result.bestPractices}/100`
  );
  console.log(`  SEO:            ${getScoreEmoji(result.seo)} ${result.seo}/100`);
  console.log('\n  Core Web Vitals:');
  console.log(`    FCP: ${result.metrics.fcp}`);
  console.log(`    LCP: ${result.metrics.lcp}`);
  console.log(`    TTI: ${result.metrics.tti}`);
  console.log(`    CLS: ${result.metrics.cls}`);
  console.log(`    TBT: ${result.metrics.tbt}`);
  console.log(`    Speed Index: ${result.metrics.si}`);
});

console.log('\n' + '═'.repeat(80));

// Check if performance target is met
const desktopPerf = results.find(r => r.name === 'Desktop')?.performance || 0;
const mobilePerf = results.find(r => r.name === 'Mobile')?.performance || 0;

if (desktopPerf >= 85 && mobilePerf >= 85) {
  console.log('\n✅ SUCCESS: Performance targets met (85+ on both desktop and mobile)');
  process.exit(0);
} else {
  console.log('\n⚠️  WARNING: Performance targets not met');
  console.log(`   Desktop: ${desktopPerf}/100 (target: 85+)`);
  console.log(`   Mobile: ${mobilePerf}/100 (target: 85+)`);
  process.exit(1);
}

function getScoreEmoji(score) {
  if (score >= 90) return '🟢';
  if (score >= 50) return '🟡';
  return '🔴';
}
