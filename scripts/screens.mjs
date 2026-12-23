// 스토어용 앱 캡처(heyvoca_app/docs/launch/store/raw/*.png)를 랜딩용 webp 로 옮긴다.
// 캡처가 바뀌면: node scripts/screens.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const RAW = path.resolve(ROOT, '../heyvoca_app/docs/launch/store/raw');
const OUT = path.join(ROOT, 'public/images/screens');
const NAMES = ['home', 'plant_word', 'stats', 'quiz_choice', 'quiz_correct', 'quiz_spell', 'quiz_sentence', 'streak', 'books', 'ja'];

fs.mkdirSync(OUT, { recursive: true });
for (const name of NAMES) {
  const src = path.join(RAW, `${name}.png`);
  if (!fs.existsSync(src)) {
    console.log(`[screens] 없음: ${name}`);
    continue;
  }
  await sharp(src).resize({ width: 600 }).webp({ quality: 80 }).toFile(path.join(OUT, `${name}.webp`));
  console.log(`[screens] ${name}`);
}
