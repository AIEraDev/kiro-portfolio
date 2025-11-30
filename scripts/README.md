# Testing Scripts

This directory contains automated testing scripts for the portfolio website.

## Available Scripts

### 1. Performance Testing Tool (`test-performance.html`)

An interactive HTML-based testing tool that runs in the browser.

**Usage:**

```bash
# Open in browser
open scripts/test-performance.html
# or
file:///path/to/project/scripts/test-performance.html
```

**Features:**

- FPS testing for animations
- Responsive viewport testing
- Keyboard navigation checks
- Performance metrics
- Accessibility checks
- Theme toggle testing
- Form validation testing

### 2. Lighthouse Testing (`lighthouse-test.js`)

Automated Lighthouse audits for performance, accessibility, best practices, and SEO.

**Prerequisites:**

```bash
npm install -g lighthouse
```

**Usage:**

```bash
# Start dev server first
npm run dev

# In another terminal
npm run test:lighthouse
# or
node scripts/lighthouse-test.js
```

**Output:**

- HTML reports in `lighthouse-reports/`
- JSON data for analysis
- Console summary with scores
- Pass/fail based on 85+ performance target

**Environment Variables:**

```bash
TEST_URL=http://localhost:5173  # Default
```

### 3. Responsive Design Testing (`test-responsive.js`)

Automated screenshot testing across different viewport sizes.

**Prerequisites:**

```bash
npm install --save-dev puppeteer
```

**Usage:**

```bash
# Start dev server first
npm run dev

# In another terminal
npm run test:responsive
# or
node scripts/test-responsive.js
```

**Output:**

- Screenshots in `screenshots/` directory
- Full page screenshots for each device
- Section-specific screenshots
- Touch target size analysis
- CLS (Cumulative Layout Shift) measurements

**Devices Tested:**

- iPhone SE (375x667)
- iPhone 12 Pro (390x844)
- iPad (768x1024)
- iPad Pro (1024x1366)
- Desktop HD (1366x768)
- Desktop Full HD (1920x1080)
- Desktop 4K (2560x1440)

### 4. Accessibility Testing (`test-accessibility.js`)

Automated accessibility testing using axe-core.

**Prerequisites:**

```bash
npm install --save-dev puppeteer @axe-core/puppeteer
```

**Usage:**

```bash
# Start dev server first
npm run dev

# In another terminal
npm run test:a11y
# or
node scripts/test-accessibility.js
```

**Output:**

- Detailed accessibility report in `accessibility-reports/`
- Console output with violations
- Heading hierarchy analysis
- Image alt text checks
- Form label checks
- Button text checks
- Keyboard navigation analysis

**Exit Codes:**

- `0`: Success (no critical/serious issues)
- `1`: Failure (critical or serious issues found)

## Running All Tests

```bash
# Start dev server
npm run dev

# In another terminal, run all tests
npm run test:all
```

This will run:

1. Lighthouse audit (desktop + mobile)
2. Responsive design tests
3. Accessibility tests

## Test Reports

### Generated Directories

- `lighthouse-reports/` - Lighthouse HTML and JSON reports
- `screenshots/` - Responsive design screenshots
- `accessibility-reports/` - Accessibility test results

### Report Files

- `TESTING_CHECKLIST.md` - Comprehensive manual testing checklist
- `BROWSER_TESTING_GUIDE.md` - Detailed browser testing guide
- `TEST_REPORT_TEMPLATE.md` - Template for documenting test results
- `QUICK_TEST_GUIDE.md` - Quick reference for running tests

## Customization

### Lighthouse Test

Edit `lighthouse-test.js` to:

- Change URL: `const URL = 'http://localhost:5173'`
- Add more test configurations
- Adjust score thresholds
- Customize output format

### Responsive Test

Edit `test-responsive.js` to:

- Add/remove device configurations
- Change sections to test
- Adjust screenshot settings
- Modify touch target size threshold

### Accessibility Test

Edit `test-accessibility.js` to:

- Adjust axe-core rules
- Add custom checks
- Change severity thresholds
- Customize report format

## Troubleshooting

### Lighthouse Not Found

```bash
npm install -g lighthouse
# or
npx lighthouse --version
```

### Puppeteer Issues

```bash
# Install dependencies
npm install --save-dev puppeteer

# If Chrome download fails
PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true npm install puppeteer
```

### Port Already in Use

```bash
# Change port in vite.config.ts or use different port
TEST_URL=http://localhost:3000 npm run test:lighthouse
```

### Permission Denied

```bash
# Make scripts executable
chmod +x scripts/*.js
```

## CI/CD Integration

### GitHub Actions Example

```yaml
name: Test Portfolio

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Start server
        run: npm run preview &

      - name: Wait for server
        run: npx wait-on http://localhost:4173

      - name: Run tests
        run: TEST_URL=http://localhost:4173 npm run test:all

      - name: Upload reports
        uses: actions/upload-artifact@v2
        with:
          name: test-reports
          path: |
            lighthouse-reports/
            screenshots/
            accessibility-reports/
```

## Best Practices

1. **Always start dev server first** before running tests
2. **Run tests in order**: Lighthouse → Responsive → Accessibility
3. **Review reports** in generated directories
4. **Document findings** using TEST_REPORT_TEMPLATE.md
5. **Fix critical issues** before moving to next test
6. **Re-run tests** after fixes to verify
7. **Keep reports** for comparison over time

## Performance Tips

- Close other applications during testing
- Use consistent network conditions
- Run tests multiple times for accuracy
- Test on real devices when possible
- Monitor system resources during tests

## Additional Tools

### Browser DevTools

- Chrome DevTools (F12)
- Firefox Developer Tools (F12)
- Safari Web Inspector (Cmd+Option+I)

### Browser Extensions

- axe DevTools
- WAVE
- Lighthouse
- React Developer Tools

### Online Tools

- [WebPageTest](https://www.webpagetest.org/)
- [GTmetrix](https://gtmetrix.com/)
- [PageSpeed Insights](https://pagespeed.web.dev/)

## Support

For issues or questions:

1. Check the troubleshooting section
2. Review the testing guides
3. Check console output for errors
4. Verify dev server is running
5. Check Node.js and npm versions

## Version Requirements

- Node.js: 18+
- npm: 9+
- Chrome/Chromium: Latest
- Lighthouse: 11+
- Puppeteer: 21+
