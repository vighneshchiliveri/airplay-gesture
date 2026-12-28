// Run by GitHub Actions: stamps the version and repository into the app
const fs = require('fs'), v = process.env.VERSION;
fs.writeFileSync('www/version.json', JSON.stringify({ version: v, repo: process.env.GITHUB_REPOSITORY }));
const p = require('../package.json'); p.version = v;
fs.writeFileSync('package.json', JSON.stringify(p, null, 1));
