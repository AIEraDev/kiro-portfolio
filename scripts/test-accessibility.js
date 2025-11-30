#!/usr/bin/env node

/**
 * Accessibility Testing Script
 *
 * This script runs automated accessibility tests using axe-core
 * and generates a detailed report.
 *
 * Requires: puppeteer, axe-core
 * Install: npm install --save-dev puppeteer axe-core
 *
 * Usage: node scripts/test-accessibility.js
 */

const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');
const { AxePuppeteer } = require('@axe-core/puppeteer');

const URL = process.env.TEST_URL || 'http://localhost:5173';
const OUTPUT_DIR = path.join(__dirname, '../accessibility-reports');

// Ensure output directory exists
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

async function testAccessibility() {
  console.log('♿ Starting Accessibility Tests...\n');
  console.log(`Testing URL: ${URL}\n`);

  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();

  try {
    // Navigate to page
    await page.goto(URL, {
      waitUntil: 'networkidle2',
      timeout: 30000,
    });

    console.log('✓ Page loaded successfully\n');

    // Run axe accessibility tests
    console.log('Running axe-core accessibility scan...\n');
    const results = await new AxePuppeteer(page).analyze();

    // Process results
    const violations = results.violations;
    const passes = results.passes;
    const incomplete = results.incomplete;

    console.log('═'.repeat(80));
    console.log('ACCESSIBILITY TEST RESULTS');
    console.log('═'.repeat(80));

    console.log(`\n✓ Passed: ${passes.length} rules`);
    console.log(`✗ Violations: ${violations.length} rules`);
    console.log(`⚠ Incomplete: ${incomplete.length} rules\n`);

    // Display violations
    if (violations.length > 0) {
      console.log('VIOLATIONS:\n');
      violations.forEach((violation, index) => {
        console.log(`${index + 1}. ${violation.id} (${violation.impact})`);
        console.log(`   Description: ${violation.description}`);
        console.log(`   Help: ${violation.help}`);
        console.log(`   Affected elements: ${violation.nodes.length}`);
        violation.nodes.slice(0, 3).forEach(node => {
          console.log(`   - ${node.html.substring(0, 80)}...`);
          if (node.failureSummary) {
            console.log(`     ${node.failureSummary.split('\n')[0]}`);
          }
        });
        console.log('');
      });
    }

    // Display incomplete tests
    if (incomplete.length > 0) {
      console.log('INCOMPLETE (Manual Review Needed):\n');
      incomplete.forEach((item, index) => {
        console.log(`${index + 1}. ${item.id}`);
        console.log(`   Description: ${item.description}`);
        console.log(`   Elements to review: ${item.nodes.length}\n`);
      });
    }

    // Additional manual checks
    console.log('═'.repeat(80));
    console.log('ADDITIONAL CHECKS');
    console.log('═'.repeat(80) + '\n');

    // Check heading hierarchy
    const headings = await page.evaluate(() => {
      const headingElements = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
      return Array.from(headingElements).map(h => ({
        level: parseInt(h.tagName[1]),
        text: h.textContent.trim().substring(0, 50),
      }));
    });

    console.log('Heading Hierarchy:');
    let previousLevel = 0;
    let hierarchyIssues = 0;
    headings.forEach(heading => {
      const indent = '  '.repeat(heading.level - 1);
      console.log(`${indent}h${heading.level}: ${heading.text}`);

      if (heading.level > previousLevel + 1 && previousLevel !== 0) {
        hierarchyIssues++;
      }
      previousLevel = heading.level;
    });

    if (hierarchyIssues > 0) {
      console.log(`⚠ Found ${hierarchyIssues} heading hierarchy issues\n`);
    } else {
      console.log('✓ Heading hierarchy is correct\n');
    }

    // Check for images without alt text
    const imagesWithoutAlt = await page.evaluate(() => {
      const images = document.querySelectorAll('img');
      return Array.from(images)
        .filter(img => !img.hasAttribute('alt'))
        .map(img => img.src);
    });

    if (imagesWithoutAlt.length > 0) {
      console.log(`✗ Found ${imagesWithoutAlt.length} images without alt text:`);
      imagesWithoutAlt.slice(0, 5).forEach(src => {
        console.log(`  - ${src}`);
      });
      console.log('');
    } else {
      console.log('✓ All images have alt text\n');
    }

    // Check for form labels
    const inputsWithoutLabels = await page.evaluate(() => {
      const inputs = document.querySelectorAll('input, textarea, select');
      const unlabeled = [];

      inputs.forEach(input => {
        const id = input.id;
        const hasLabel = id && document.querySelector(`label[for="${id}"]`);
        const hasAriaLabel =
          input.hasAttribute('aria-label') || input.hasAttribute('aria-labelledby');

        if (!hasLabel && !hasAriaLabel) {
          unlabeled.push({
            type: input.type || input.tagName.toLowerCase(),
            name: input.name || 'unnamed',
          });
        }
      });

      return unlabeled;
    });

    if (inputsWithoutLabels.length > 0) {
      console.log(`✗ Found ${inputsWithoutLabels.length} form inputs without labels:`);
      inputsWithoutLabels.forEach(input => {
        console.log(`  - ${input.type} (name: ${input.name})`);
      });
      console.log('');
    } else {
      console.log('✓ All form inputs have labels\n');
    }

    // Check for buttons without text
    const buttonsWithoutText = await page.evaluate(() => {
      const buttons = document.querySelectorAll('button');
      return Array.from(buttons)
        .filter(btn => !btn.textContent.trim() && !btn.hasAttribute('aria-label'))
        .map(btn => btn.outerHTML.substring(0, 80));
    });

    if (buttonsWithoutText.length > 0) {
      console.log(`✗ Found ${buttonsWithoutText.length} buttons without text or aria-label:`);
      buttonsWithoutText.slice(0, 5).forEach(html => {
        console.log(`  - ${html}...`);
      });
      console.log('');
    } else {
      console.log('✓ All buttons have text or aria-label\n');
    }

    // Check color contrast
    console.log('Color Contrast:');
    console.log('  Note: Run Lighthouse or axe DevTools for detailed contrast analysis\n');

    // Check for skip link
    const hasSkipLink = await page.evaluate(() => {
      const skipLink = document.querySelector('a[href="#main-content"], a[href="#main"]');
      return !!skipLink;
    });

    if (hasSkipLink) {
      console.log('✓ Skip to main content link found\n');
    } else {
      console.log('⚠ No skip to main content link found\n');
    }

    // Check for lang attribute
    const hasLang = await page.evaluate(() => {
      return document.documentElement.hasAttribute('lang');
    });

    if (hasLang) {
      console.log('✓ HTML lang attribute present\n');
    } else {
      console.log('✗ HTML lang attribute missing\n');
    }

    // Test keyboard navigation
    console.log('═'.repeat(80));
    console.log('KEYBOARD NAVIGATION TEST');
    console.log('═'.repeat(80) + '\n');

    const focusableElements = await page.evaluate(() => {
      const selectors = 'a[href], button, input, textarea, select, [tabindex]:not([tabindex="-1"])';
      const elements = document.querySelectorAll(selectors);
      return {
        count: elements.length,
        withPositiveTabIndex: Array.from(elements).filter(el => el.tabIndex > 0).length,
      };
    });

    console.log(`Focusable elements: ${focusableElements.count}`);
    if (focusableElements.withPositiveTabIndex > 0) {
      console.log(
        `⚠ Found ${focusableElements.withPositiveTabIndex} elements with positive tabindex (should use 0 or -1)\n`
      );
    } else {
      console.log('✓ No positive tabindex values found\n');
    }

    // Generate JSON report
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const reportPath = path.join(OUTPUT_DIR, `accessibility-report-${timestamp}.json`);
    fs.writeFileSync(reportPath, JSON.stringify(results, null, 2));

    console.log('═'.repeat(80));
    console.log(`\nDetailed report saved to: ${reportPath}\n`);

    // Summary
    const criticalViolations = violations.filter(v => v.impact === 'critical').length;
    const seriousViolations = violations.filter(v => v.impact === 'serious').length;
    const moderateViolations = violations.filter(v => v.impact === 'moderate').length;
    const minorViolations = violations.filter(v => v.impact === 'minor').length;

    console.log('SUMMARY:');
    console.log(`  Critical: ${criticalViolations}`);
    console.log(`  Serious: ${seriousViolations}`);
    console.log(`  Moderate: ${moderateViolations}`);
    console.log(`  Minor: ${minorViolations}`);
    console.log(`  Total: ${violations.length}\n`);

    if (criticalViolations > 0 || seriousViolations > 0) {
      console.log('❌ FAIL: Critical or serious accessibility issues found\n');
      process.exit(1);
    } else if (violations.length > 0) {
      console.log('⚠️  WARNING: Accessibility issues found (moderate/minor)\n');
      process.exit(0);
    } else {
      console.log('✅ SUCCESS: No accessibility violations found\n');
      process.exit(0);
    }
  } catch (error) {
    console.error('❌ Test failed:', error);
    process.exit(1);
  } finally {
    await browser.close();
  }
}

// Run tests
testAccessibility();
