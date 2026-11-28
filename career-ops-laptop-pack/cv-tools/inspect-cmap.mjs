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

// Inspect CMap 25
console.log('CMap sample:');
console.log(getStream(25)?.slice(0, 500));
