import fs from 'fs';
import zlib from 'zlib';

const buf = fs.readFileSync('D:/study/advance-be/CV_Ngo_Quoc_Dat_Fullstack_Developer.pdf');
const str = buf.toString('latin1');

function getStream(objNum) {
  const tag = objNum + ' 0 obj';
  const pos = str.indexOf(tag);
  if (pos === -1) return null;
  const streamIdx = str.indexOf('stream', pos);
  let sStart = streamIdx + 6;
  if (str.charCodeAt(sStart) === 13) sStart++;
  if (str.charCodeAt(sStart) === 10) sStart++;
  const sEnd = str.indexOf('endstream', sStart);
  const raw = buf.subarray(sStart, sEnd);
  try { return zlib.inflateSync(raw).toString('latin1'); } catch(e) { return raw.toString('latin1'); }
}

const fontDictMatch = str.match(/\/Font\s*<<([^>]+)>>/);
const fontMap = {};
for (const m of fontDictMatch[1].matchAll(/\/([A-Z0-9]+)\s+(\d+)\s+0\s+R/g)) {
  const fName = m[1];
  const fObj = m[2];
  const fObjStr = str.slice(str.indexOf(fObj + ' 0 obj'), str.indexOf('endobj', str.indexOf(fObj + ' 0 obj')));
  const toUnicodeMatch = fObjStr.match(/\/ToUnicode\s+(\d+)\s+0\s+R/);
  const baseFontMatch = fObjStr.match(/\/BaseFont\s*\/([^\s\/]+)/);
  const cmapText = toUnicodeMatch ? getStream(toUnicodeMatch[1]) : null;
  const map = {};
  if (cmapText) {
    for (const r of cmapText.matchAll(/<([0-9a-fA-F]+)>\s+<([0-9a-fA-F]+)>\s+<([0-9a-fA-F]+)>/g)) {
      const start = parseInt(r[1], 16);
      const end = parseInt(r[2], 16);
      let target = parseInt(r[3], 16);
      for (let code = start; code <= end; code++, target++) {
        map[code] = String.fromCharCode(target);
      }
    }
    for (const c of cmapText.matchAll(/<([0-9a-fA-F]+)>\s+<([0-9a-fA-F]+)>/g)) {
      map[parseInt(c[1], 16)] = String.fromCharCode(parseInt(c[2], 16));
    }
  }
  fontMap[fName] = { baseFont: baseFontMatch ? baseFontMatch[1] : '', map };
}

const contentObjMatch = str.match(/\/Contents\s+(\d+)\s+0\s+R/);
const pageStream = getStream(contentObjMatch[1]);

const btBlocks = [...pageStream.matchAll(/BT([\s\S]*?)ET/g)];
const textItems = [];
for (const b of btBlocks) {
  const bContent = b[1];
  let font = '';
  let size = 0;
  const fontMatch = bContent.match(/\/([A-Z0-9]+)\s+([\d.]+)\s+Tf/);
  if (fontMatch) {
    font = fontMatch[1];
    size = parseFloat(fontMatch[2]);
  }
  let x = 0, y = 0;
  const tmMatch = bContent.match(/([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)\s+Tm/);
  if (tmMatch) {
    x = parseFloat(tmMatch[5]);
    y = parseFloat(tmMatch[6]);
  }
  const hexMatches = [...bContent.matchAll(/<([0-9a-fA-F]+)>\s*Tj/g)];
  let text = '';
  const cmap = fontMap[font]?.map || {};
  for (const h of hexMatches) {
    const hex = h[1];
    for (let i = 0; i < hex.length; i += 4) {
      const code = parseInt(hex.slice(i, i + 4), 16);
      text += cmap[code] || String.fromCharCode(code);
    }
  }
  if (text.trim()) {
    textItems.push({ y: Math.round(y), x: Math.round(x), font: fontMap[font]?.baseFont.replace(/^[A-Z]+\+/, ''), size, text });
  }
}
textItems.sort((a, b) => a.y - b.y || a.x - b.x);
for (const t of textItems) {
  console.log('y=' + t.y.toString().padStart(4) + ', x=' + t.x.toString().padStart(3) + ', [' + t.font + ' ' + t.size + 'pt]: ' + t.text);
}
