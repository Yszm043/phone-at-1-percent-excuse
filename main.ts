// Writes the entry text to entry.txt
const fs = require('node:fs');
const path = require('node:path');

const text = "I'm at 1%. I'm not dying \u2014 I'm just going to lie down in the dark until you say you're sorry.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'entry.txt'), text, 'utf8');
