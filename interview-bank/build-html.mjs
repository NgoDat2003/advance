// Sinh interview-bank/index.html từ 4 file vi/*.md (không cần thư viện ngoài).
// Chạy: node interview-bank/build-html.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const TOOLS = [
  { id: 'nodejs', name: 'Node.js', version: 'Node 22/24' },
  { id: 'nestjs', name: 'NestJS', version: 'NestJS 10/11' },
  { id: 'react', name: 'React', version: 'React 19' },
  { id: 'nextjs', name: 'Next.js', version: 'Next.js 15' },
];

// ---------- Markdown tối giản: đủ cho bullet lồng nhau, code, bold, link ----------
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Link trong md tính từ vi/, còn index.html nằm ở interview-bank/ nên đổi ../sources → sources
const fixHref = (u) => u.replace(/^\.\.\/sources\//, 'sources/');

function inline(text) {
  const codes = [];
  let s = text.replace(/`([^`]+)`/g, (_, c) => `\u0000${codes.push(esc(c)) - 1}\u0000`);
  s = esc(s)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${fixHref(u)}" target="_blank" rel="noopener">${t}</a>`)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codes[+i]}</code>`);
}

function md(block) {
  const lines = block.replace(/\r/g, '').split('\n');
  const out = [];
  const stack = []; // độ thụt của các <ul> đang mở
  let para = [];
  const flushPara = () => { if (para.length) { out.push(`<p>${inline(para.join(' '))}</p>`); para = []; } };
  const closeLists = (to = -1) => { while (stack.length && stack[stack.length - 1] > to) { out.push('</li></ul>'); stack.pop(); } };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^\s*```/.test(line)) {
      flushPara(); closeLists();
      const lang = line.trim().slice(3);
      const buf = [];
      while (++i < lines.length && !/^\s*```/.test(lines[i])) buf.push(lines[i]);
      out.push(`<pre data-lang="${esc(lang)}"><code>${esc(buf.join('\n'))}</code></pre>`);
      continue;
    }
    const li = line.match(/^(\s*)[-*] (.*)$/);
    if (li) {
      flushPara();
      const ind = li[1].length;
      if (!stack.length || ind > stack[stack.length - 1]) { out.push('<ul><li>'); stack.push(ind); }
      else { closeLists(ind); out.push('</li><li>'); }
      out.push(inline(li[2]));
      continue;
    }
    if (!line.trim()) { flushPara(); continue; }
    if (stack.length && /^\s+\S/.test(line)) { out.push(' ' + inline(line.trim())); continue; }
    closeLists();
    if (line.startsWith('> ')) { flushPara(); out.push(`<blockquote>${inline(line.slice(2))}</blockquote>`); continue; }
    para.push(line.trim());
  }
  flushPara(); closeLists();
  return out.join('');
}

// ---------- Tách câu hỏi ----------
function parse(tool) {
  const src = readFileSync(join(ROOT, 'vi', `${tool.id}.md`), 'utf8').replace(/\r/g, '');
  const parts = src.split(/^### (?=\d+\. )/m).slice(1);
  return parts.map((part) => {
    const body = part.split(/^## /m)[0]; // cắt phần heading level tiếp theo
    const nl = body.indexOf('\n');
    const head = body.slice(0, nl).trim();
    const [, num, title] = head.match(/^(\d+)\. (.*)$/);
    const rest = body.slice(nl + 1);
    const metaLine = rest.split('\n').find((l) => l.trim()) || '';
    const level = (metaLine.match(/`(Junior|Middle|Senior)`/) || [])[1] || 'Junior';
    const source = metaLine.replace(/^`[^`]+`\s*·\s*nguồn:\s*/, '');
    const afterMeta = rest.slice(rest.indexOf(metaLine) + metaLine.length);
    const [ansPart, followPart = ''] = afterMeta.split('**Hỏi xoáy tiếp:**');
    const answer = ansPart.replace('**Ý trả lời:**', '').trim();
    return {
      id: `${tool.id}-${num}`, tool: tool.id, num: +num, level,
      title: inline(title), plain: title,
      source: inline(source), answer: md(answer), follow: md(followPart.trim()),
    };
  });
}

const data = TOOLS.flatMap(parse);
for (const t of TOOLS) {
  const qs = data.filter((q) => q.tool === t.id);
  const by = (l) => qs.filter((q) => q.level === l).length;
  console.log(`${t.name}: ${qs.length} câu (J${by('Junior')} / M${by('Middle')} / S${by('Senior')})`);
}

const template = readFileSync(join(ROOT, 'index.template.html'), 'utf8');
const html = template
  .replace('/*__TOOLS__*/[]', JSON.stringify(TOOLS))
  .replace('/*__DATA__*/[]', JSON.stringify(data).replace(/</g, '\\u003c'));
writeFileSync(join(ROOT, 'index.html'), html);
console.log(`Đã ghi ${join(ROOT, 'index.html')} (${data.length} câu)`);
