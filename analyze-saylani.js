const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  // Set viewport for desktop
  await page.setViewportSize({ width: 1920, height: 1080 });

  console.log('Navigating to Saylani Welfare website...');
  await page.goto('https://saylaniwelfare.com/', { waitUntil: 'networkidle', timeout: 60000 });

  // Get page title
  const title = await page.title();
  console.log('\n=== PAGE TITLE ===');
  console.log(title);

  // Get main color scheme
  const colors = await page.evaluate(() => {
    const styles = getComputedStyle(document.documentElement);
    return {
      backgroundColor: styles.backgroundColor,
      color: styles.color,
    };
  });
  console.log('\n=== BASE COLORS ===');
  console.log(colors);

  // Analyze header
  const header = await page.$('header, .header, #header, nav, .nav, .navbar');
  if (header) {
    const headerHtml = await header.evaluate(el => el.outerHTML);
    console.log('\n=== HEADER HTML (first 3000 chars) ===');
    console.log(headerHtml.substring(0, 3000));
  }

  // Get all sections
  const sections = await page.$$('section, .section, main > div, .container');
  console.log('\n=== SECTIONS COUNT ===');
  console.log(sections.length);

  // Analyze each section
  for (let i = 0; i < Math.min(sections.length, 20); i++) {
    const section = sections[i];
    const className = await section.getAttribute('class');
    const id = await section.getAttribute('id');
    const text = await section.textContent();
    const shortText = text ? text.substring(0, 200) : '';
    console.log(`\n--- Section ${i} ---`);
    console.log(`Class: ${className}`);
    console.log(`ID: ${id}`);
    console.log(`Text preview: ${shortText}`);
  }

  // Get all buttons
  const buttons = await page.$$('button, .btn, a[class*="btn"], a[class*="button"], a[class*="donate"]');
  console.log('\n=== BUTTONS ===');
  for (const btn of buttons.slice(0, 15)) {
    const text = await btn.textContent();
    const className = await btn.getAttribute('class');
    const href = await btn.getAttribute('href');
    console.log(`Text: "${text?.trim()}" | Class: ${className} | Href: ${href}`);
  }

  // Get hero section
  const hero = await page.$('section:first-of-type, .hero, #hero, .banner, .home-hero');
  if (hero) {
    const heroHtml = await hero.evaluate(el => el.outerHTML);
    console.log('\n=== HERO SECTION ===');
    console.log(heroHtml.substring(0, 5000));
  }

  // Get footer
  const footer = await page.$('footer, .footer, #footer');
  if (footer) {
    const footerHtml = await footer.evaluate(el => el.outerHTML);
    console.log('\n=== FOOTER ===');
    console.log(footerHtml.substring(0, 5000));
  }

  // Get color palette from computed styles
  const colorPalette = await page.evaluate(() => {
    const elements = document.querySelectorAll('*');
    const colors = new Set();
    elements.forEach(el => {
      const style = getComputedStyle(el);
      ['color', 'backgroundColor', 'borderColor'].forEach(prop => {
        const val = style[prop];
        if (val && val !== 'rgba(0, 0, 0, 0)' && val !== 'transparent') {
          colors.add(val);
        }
      });
    });
    return Array.from(colors).slice(0, 30);
  });
  console.log('\n=== COLOR PALETTE ===');
  console.log(colorPalette);

  // Get fonts
  const fonts = await page.evaluate(() => {
    const elements = document.querySelectorAll('*');
    const fonts = new Set();
    elements.forEach(el => {
      const style = getComputedStyle(el);
      if (style.fontFamily) {
        fonts.add(style.fontFamily);
      }
    });
    return Array.from(fonts);
  });
  console.log('\n=== FONTS ===');
  console.log(fonts);

  // Get navigation structure
  const navLinks = await page.$$eval('nav a, .nav a, .navbar a, header a', links =>
    links.map(a => ({ text: a.textContent?.trim(), href: a.href, class: a.className })).slice(0, 30)
  );
  console.log('\n=== NAVIGATION LINKS ===');
  console.log(navLinks);

  await browser.close();
})();