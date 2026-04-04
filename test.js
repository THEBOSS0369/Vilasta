
  const { chromium } = require('playwright-core');
  (async () => {
    try {
      const browser = await chromium.connectOverCDP('http://localhost:9222');
      //... wait we don't have CDP ...
    } catch(e) {}
  })();
