const fs = require('node:fs');
const path = require('node:path');

const entry = "it's 3pm. refill me quick. the pens are already measuring for curtains.";
const outputDir = process.env.OUTPUT_DIR || '/output';

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'entry.txt'), entry + '\n', 'utf8');
