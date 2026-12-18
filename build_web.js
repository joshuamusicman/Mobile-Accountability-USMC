const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = __dirname;
const outDir = path.join(root, "www");
const vendorDir = path.join(outDir, "vendor");

// 1. V8 Syntax Check EVERY inline <script> block in index.html BEFORE packaging!
const htmlPath = path.join(root, "index.html");
const htmlText = fs.readFileSync(htmlPath, "utf8");
const scriptRe = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi;
let match, blockIdx = 0;
while ((match = scriptRe.exec(htmlText)) !== null) {
  blockIdx++;
  const code = match[1];
  const idMatch = match[0].match(/\bid="([^"]+)"/i);
  const label = idMatch ? idMatch[1] : `inline-script-${blockIdx}`;
  try {
    new vm.Script(code, { filename: `index.html#${label}` });
    console.log(`[JS OK] ${label} (${code.length.toLocaleString()} bytes)`);
  } catch (err) {
    console.error(`[FATAL JS SYNTAX ERROR] in ${label}: ${err.message}`);
    console.error(err.stack);
    process.exit(1);
  }
}
if (blockIdx === 0) {
  throw new Error("No inline <script> blocks found in index.html!");
}

// 2. Build offline www/ bundle
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(vendorDir, { recursive: true });

const staticFiles = [
  "index.html",
  "icon-512.png",
  "icon-192.png",
  "apple-touch-icon.png",
  "favicon.png",
  "SL-3-11477B.pdf",
  "lti_logo_left.png",
  "lti_logo_right.png",
];

for (const file of staticFiles) {
  const src = path.join(root, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(outDir, file));
  }
}

const vendorCopies = [
  ["node_modules/pdfjs-dist/build/pdf.min.js", "pdf.min.js"],
  ["node_modules/pdfjs-dist/build/pdf.worker.min.js", "pdf.worker.min.js"],
  ["node_modules/jspdf/dist/jspdf.umd.min.js", "jspdf.umd.min.js"],
  ["node_modules/jspdf-autotable/dist/jspdf.plugin.autotable.min.js", "jspdf.plugin.autotable.min.js"],
  ["node_modules/pdf-lib/dist/pdf-lib.min.js", "pdf-lib.min.js"],
  ["node_modules/@zxing/library/umd/index.min.js", "zxing.min.js"],
];

for (const [relSrc, destName] of vendorCopies) {
  const src = path.join(root, relSrc);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing required vendor file: ${relSrc}. Run npm install first.`);
  }
  fs.copyFileSync(src, path.join(vendorDir, destName));
}

console.log(`Built www/ bundle cleanly (${blockIdx} verified JS modules + offline PDF.js, jsPDF, pdf-lib, ZXing, & USMC templates).`);
