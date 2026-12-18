// Checks catalog.json before the app sees it: run `node scripts/check.mjs`.
import { readFileSync, existsSync, statSync } from 'node:fs';

const BUILT_IN = ['animals', 'food', 'vehicles', 'nature', 'tet', 'noel'];
const LOCALES = ['vi', 'en', 'zh', 'ja', 'ko', 'th'];
const ID = /^[a-z0-9][a-z0-9-]{0,40}$/;
const errors = [];
const warn = [];

let catalog;
try {
  catalog = JSON.parse(readFileSync('catalog.json', 'utf8'));
} catch (error) {
  console.error(`catalog.json không đọc được (thiếu dấu phẩy hoặc ngoặc?): ${error.message}`);
  process.exit(1);
}
if (catalog.version !== 1) errors.push('"version" phải là 1');
if (!Array.isArray(catalog.pictures)) errors.push('"pictures" phải là danh sách [...]');

const groups = new Set(BUILT_IN);
for (const group of catalog.categories ?? []) {
  if (!ID.test(group?.id ?? '')) errors.push(`mục "${group?.id}": id chỉ gồm chữ thường không dấu, số và dấu gạch ngang`);
  else groups.add(group.id);
}

const seen = new Set();
for (const [index, picture] of (catalog.pictures ?? []).entries()) {
  const at = `tranh "${picture?.id ?? index + 1}"`;
  if (!ID.test(picture?.id ?? '')) { errors.push(`${at}: id chỉ gồm chữ thường không dấu, số và dấu gạch ngang`); continue; }
  if (seen.has(picture.id)) errors.push(`${at}: id bị trùng`);
  seen.add(picture.id);
  if (!/\.(png|jpe?g|webp)$/i.test(picture.file ?? '')) errors.push(`${at}: "file" phải là ảnh .png/.jpg/.webp`);
  else if (!existsSync(picture.file)) errors.push(`${at}: không thấy file ${picture.file} (sai tên hoặc chưa tải lên?)`);
  else if (statSync(picture.file).size > 3 * 1024 * 1024) warn.push(`${at}: ảnh nặng hơn 3 MB, bé tải sẽ lâu`);
  if (picture.sound !== undefined && !existsSync(picture.sound)) errors.push(`${at}: không thấy file tiếng ${picture.sound}`);
  if (!groups.has(picture.category)) warn.push(`${at}: mục "${picture.category}" không có, tranh sẽ nằm trong mục "Mới"`);
  const missing = LOCALES.filter(lang => typeof picture.names?.[lang] !== 'string' || !picture.names[lang].trim());
  if (missing.includes('vi') && missing.includes('en')) errors.push(`${at}: cần ít nhất tên "vi" hoặc "en"`);
  else if (missing.length) warn.push(`${at}: thiếu tên ${missing.join(', ')} (app sẽ dùng tên tiếng Anh hoặc tiếng Việt)`);
}

for (const line of warn) console.warn(`Cảnh báo: ${line}`);
for (const line of errors) console.error(`Lỗi: ${line}`);
if (errors.length) process.exit(1);
console.log(`OK: ${seen.size} tranh`);
