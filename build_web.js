const fs = require("fs");
const path = require("path");

const root = __dirname;
const outDir = path.join(root, "www");
const vendorDir = path.join(outDir, "vendor");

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

console.log("Built www/ bundle with offline PDF.js, jsPDF, pdf-lib, and official USMC templates.");
