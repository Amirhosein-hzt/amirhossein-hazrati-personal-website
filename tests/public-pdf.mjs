import { readFile } from 'node:fs/promises';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';

const path = process.argv[2] ?? 'assets/Amirhossein-Hazrati-CV.pdf';
const data = new Uint8Array(await readFile(path));
const task = getDocument({ data, isEvalSupported: false, verbosity: 0 });
const pdf = await task.promise;
const text = [];
const annotations = [];

for (let index = 1; index <= pdf.numPages; index++) {
  const page = await pdf.getPage(index);
  const content = await page.getTextContent();
  text.push(content.items.map(item => 'str' in item ? item.str + (item.hasEOL ? '\n' : ' ') : '').join(''));
  for (const annotation of await page.getAnnotations()) {
    annotations.push(Object.fromEntries(
      Object.entries(annotation).filter(([, value]) => typeof value === 'string'),
    ));
  }
}

const { info, metadata } = await pdf.getMetadata();
const attachments = await pdf.getAttachments();
const phone = /(?:tel:|callto:)|(?<![\p{L}\d])\+?(?:\d[ \t().\u00a0\-–]*){10,15}(?!\d)/iu;
const normalize = value => value.replace(/[۰-۹٠-٩]/g, digit =>
  String(digit.charCodeAt(0) & 15));
const surfaces = [
  ['extracted text', text.join('\n')],
  ['annotations', JSON.stringify(annotations)],
  ['metadata', JSON.stringify(info) + (metadata?.getRaw() ?? '')],
];
for (const [label, value] of surfaces) {
  // PDF timestamps use the D: prefix or ISO date formatting.
  const scrubbed = normalize(value).replace(/D:\d{14}(?:[Z+-][\d']*)?|\d{4}-\d{2}-\d{2}T[\d:.]+(?:Z|[+-]\d{2}:\d{2})?/g, '');
  if (phone.test(scrubbed)) throw new Error(`Phone-like data detected in PDF ${label}`);
}
if (attachments) throw new Error('Unexpected attachments in the public PDF');
if (!text[0]?.includes('AMIRHOSSEIN HAZRATI')) throw new Error('Expected selectable CV title');
const links = annotations.map(({url}) => url).filter(Boolean);
const approved = [
  'mailto:amirhosein.hzti@gmail.com',
  'https://www.linkedin.com/in/amirhosein-hazrati',
  'https://amirhoseinhazrati.ir/',
];
if (links.some(link => !approved.includes(link.replace(/\/$/, '')) && !approved.includes(link))) {
  throw new Error('Unexpected PDF annotation link');
}
console.log(`Public PDF passed text, annotation, metadata, and attachment checks (${pdf.numPages} pages, ${links.length} links).`);
await task.destroy();
