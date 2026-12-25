// Writes the entry line to entry.txt
const fs = require('node:fs');
const path = require('node:path');

const text = "I'm at 1%. Charger, I'm sorry for what I said at 40%. Please come back.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'entry.txt'), text, 'utf8');