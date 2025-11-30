#!/usr/bin/env node

/**
 * Responsive Design Testing Script
 *
 * This script captures screenshots at different viewport sizes
 * to verify responsive layouts work correctly.
 *
 * Requires: puppeteer
 * Install: npm install --save-dev puppeteer
 *
 * Usage: node scripts/test-responsive.js
 */

const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const URL = process.env.TEST_URL || 'http://localhost:5173';
const OUTPUT_DIR = path.join(__dirname, '../screenshots');

// Ensure output directory exists
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// Device configurations to test
const devices = [
  {
    name: 'iPhone SE',
    width: 375,
    height: 667,
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  },
  {
    name: 'iPhone 12 Pro',
    width: 390,
    height: 844,
    deviceScaleFactor: 3,
    isMobile: true,
    hasTouch: true,
  },
  {
    name: 'iPad',
    width: 768,
    height: 1024,
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  },
  {
    name: 'iPad Pro',
    width: 1024,
    height: 1366,
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  },
  {
    name: 'Desktop HD',
    width: 1366,
    height: 768,
    deviceScaleFactor: 1,
    isMobile: false,
    hasTouch: false,
  },
  {
    name: 'Desktop Full HD',
    width: 1920,
    height: 1080,
    deviceScaleFactor: 1,
    isMobile: false,
    hasTouch: false,
  },
  {
    name: 'Desktop 4K',
    width: 2560,
    height: 1440,
    deviceScaleFactor: 1,
    isMobile: false,
    hasTouch: false,
  },
];

// Sections to test
const sections = [
  { name: 'hero', selector: '#hero', description: 'Hero Section' },
  { name: 'about', selector: '#about', description: 'About Section' },
  { name: 'projects', selector: '#projects', description: 'Projects Section' },
  { name: 'skills', selector: '#skills', description: 'Skills Section' },
  { name: 'contact', selector: '#contact', description: 'Contact Section' },
];

async function testResponsive() {
  console.log('🚀 Starting Responsive Design Tests...\n');
  console.log(`Testing URL: ${URL}\n`);

  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const results = [];

  for (const device of devices) {
    console.log(`\n📱 Testing ${device.name} (${device.width}x${device.height})...`);

    const page = await browser.newPage();

    // Set viewport
    await page.setViewport({
      width: device.width,
      height: device.height,
      deviceScaleFactor: device.deviceScaleFactor,
      isMobile: device.isMobile,
      hasTouch: device.hasTouch,
    });

    try {
      // Navigate to page
      await page.goto(URL, {
        waitUntil: 'networkidle2',
        timeout: 30000,
      });

      // Wait for content to load
      await page.waitForSelector('main', { timeout: 10000 });

      // Take full page screenshot
      const screenshotPath = path.join(
        OUTPUT_DIR,
        `${device.name.replace(/\s+/g, '-').toLowerCase()}-full.png`
      );
      await page.screenshot({
        path: screenshotPath,
        fullPage: true,
      });

      console.log(`   ✓ Full page screenshot saved`);

      // Test each section
      const sectionResults = [];
      for (const section of sections) {
        try {
          const element = await page.$(section.selector);
          if (element) {
            const sectionPath = path.join(
              OUTPUT_DIR,
              `${device.name.replace(/\s+/g, '-').toLowerCase()}-${section.name}.png`
            );
            await element.screenshot({ path: sectionPath });
            sectionResults.push({ section: section.name, status: 'success' });
            console.log(`   ✓ ${section.description} screenshot saved`);
          } else {
            sectionResults.push({ section: section.name, status: 'not found' });
            console.log(`   ⚠ ${section.description} not found`);
          }
        } catch (error) {
          sectionResults.push({ section: section.name, status: 'error', error: error.message });
          console.log(`   ✗ ${section.description} error: ${error.message}`);
        }
      }

      // Test touch targets on mobile
      if (device.isMobile) {
        const touchTargets = await page.evaluate(() => {
          const buttons = document.querySelectorAll('button, a[href]');
          const smallTargets = [];

          buttons.forEach(btn => {
            const rect = btn.getBoundingClientRect();
            const width = rect.width;
            const height = rect.height;

            if (width < 44 || height < 44) {
              smallTargets.push({
                tag: btn.tagName,
                text: btn.textContent.trim().substring(0, 30),
                width: Math.round(width),
                height: Math.round(height),
              });
            }
          });

          return smallTargets;
        });

        if (touchTargets.length > 0) {
          console.log(`   ⚠ Found ${touchTargets.length} touch targets smaller than 44x44px`);
          touchTargets.slice(0, 3).forEach(target => {
            console.log(
              `     - ${target.tag}: "${target.text}" (${target.width}x${target.height}px)`
            );
          });
        } else {
          console.log(`   ✓ All touch targets meet 44x44px minimum`);
        }
      }

      // Test layout shifts
      const cls = await page.evaluate(() => {
        return new Promise(resolve => {
          let clsValue = 0;
          const observer = new PerformanceObserver(list => {
            for (const entry of list.getEntries()) {
              if (!entry.hadRecentInput) {
                clsValue += entry.value;
              }
            }
          });
          observer.observe({ type: 'layout-shift', buffered: true });

          setTimeout(() => {
            observer.disconnect();
            resolve(clsValue);
          }, 2000);
        });
      });

      const clsStatus = cls < 0.1 ? '✓' : cls < 0.25 ? '⚠' : '✗';
      console.log(`   ${clsStatus} Cumulative Layout Shift: ${cls.toFixed(4)}`);

      results.push({
        device: device.name,
        viewport: `${device.width}x${device.height}`,
        sections: sectionResults,
        cls: cls,
        screenshot: screenshotPath,
      });
    } catch (error) {
      console.error(`   ✗ Error testing ${device.name}:`, error.message);
      results.push({
        device: device.name,
        viewport: `${device.width}x${device.height}`,
        error: error.message,
      });
    }

    await page.close();
  }

  await browser.close();

  // Generate summary report
  console.log('\n\n📋 Test Summary\n');
  console.log('═'.repeat(80));

  results.forEach(result => {
    console.log(`\n${result.device} (${result.viewport}):`);
    if (result.error) {
      console.log(`  ✗ Error: ${result.error}`);
    } else {
      console.log(`  Screenshots: ${result.screenshot}`);
      console.log(`  CLS: ${result.cls.toFixed(4)} ${result.cls < 0.1 ? '✓' : '⚠'}`);
      if (result.sections) {
        const successCount = result.sections.filter(s => s.status === 'success').length;
        console.log(`  Sections: ${successCount}/${result.sections.length} captured`);
      }
    }
  });

  console.log('\n' + '═'.repeat(80));
  console.log(`\n✅ Testing complete! Screenshots saved to: ${OUTPUT_DIR}\n`);
}

// Run tests
testResponsive().catch(error => {
  console.error('❌ Test failed:', error);
  process.exit(1);
});
