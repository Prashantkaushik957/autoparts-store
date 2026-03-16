import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

async function scrape() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const products: any[] = [];

  const mainUrl = 'https://szap.kz/';
  console.log(`Navigating to ${mainUrl}...`);
  try {
    await page.goto(mainUrl, { waitUntil: 'domcontentloaded', timeout: 60000 });
  } catch (e) {
    console.error('Failed to navigate to homepage, retrying with networkidle...');
    await page.goto(mainUrl, { waitUntil: 'networkidle', timeout: 60000 });
  }

  // Get Brand URLs (Main categories) from homepage buttons
  const brandLinks = await page.evaluate(() => {
    const links = Array.from(document.querySelectorAll('a.elementor-button-link[href*="/product-category/"]'));
    return links.map(a => (a as HTMLAnchorElement).href);
  });

  const uniqueBrands = Array.from(new Set(brandLinks));
  console.log(`Found ${uniqueBrands.length} unique brands. Starting scrape...`);

  for (const brandUrl of uniqueBrands.slice(0, 3)) { 
    console.log(`Scraping brand: ${brandUrl}`);
    try {
      await page.goto(brandUrl, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await page.waitForTimeout(2000);
    } catch (e) {
      console.error(`Failed to navigate to brand ${brandUrl}, skipping...`);
      continue;
    }

    // In some cases, brand pages lead directly to model lists
    const modelLinks = await page.evaluate(() => {
        const links = Array.from(document.querySelectorAll('.elementor-button-link'));
        return links.map(a => (a as HTMLAnchorElement).href).filter(href => href.includes('product-category'));
    });

    const uniqueModels = Array.from(new Set(modelLinks));

    for (const modelUrl of uniqueModels.slice(0, 2)) {
      console.log(`  Scraping model: ${modelUrl}`);
      try {
        await page.goto(modelUrl, { waitUntil: 'domcontentloaded', timeout: 60000 });
        await page.waitForTimeout(2000);
      } catch (e) {
        console.error(`Failed to navigate to model ${modelUrl}, skipping...`);
        continue;
      }

      // Scrape products on this page using the EXACT selectors found in debug
      const pageProducts = await page.evaluate(() => {
        const items = Array.from(document.querySelectorAll('.jet-listing-grid__item'));
        return items.map(item => {
          const htmlItem = item as HTMLElement;
          // The subagent found .product_title for the name
          const nameElement = htmlItem.querySelector('.product_title') || htmlItem.querySelector('.jet-listing-dynamic-field__content');
          const name = nameElement?.textContent?.trim() || '';
          
          // The subagent found .elementor-widget-theme-post-featured-image img for the image
          const imageElement = htmlItem.querySelector('.elementor-widget-theme-post-featured-image img') || htmlItem.querySelector('.jet-listing-dynamic-image img');
          const image = imageElement?.getAttribute('src') || '';
          
          // Price extraction - the subagent mentioned innerText or woocommerce-Price-amount
          const priceText = htmlItem.innerText || '';
          const priceMatch = priceText.match(/Цена:\s*(\d[\d\s]*)/) || priceText.match(/(\d[\d\s]*)\s*₸/);
          const price = priceMatch ? parseFloat(priceMatch[1].replace(/\s/g, '')) : 0;
          
          return {
            name,
            image,
            price,
            sku: `SZAP-${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
            description: `Auto part from szap.kz`,
            category: document.title.split('|')[0].trim()
          };
        }).filter(p => p.name !== '' && p.image !== '');
      });

      products.push(...pageProducts);
    }
  }

  const scriptsDir = path.join(process.cwd(), 'scripts');
  if (!fs.existsSync(scriptsDir)) {
    fs.mkdirSync(scriptsDir);
  }

  const outputPath = path.join(scriptsDir, 'products.json');
  fs.writeFileSync(outputPath, JSON.stringify(products, null, 2));
  console.log(`Scraping complete. Saved ${products.length} products to ${outputPath}`);

  await browser.close();
}

scrape().catch(err => {
  console.error('Scrape failed:', err);
  process.exit(1);
});
