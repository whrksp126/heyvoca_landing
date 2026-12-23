// 스토어용 앱 캡처(heyvoca_app/docs/launch/store/raw_v2/*.png)를 랜딩용 webp 로 옮긴다.
// 캡처가 바뀌면: node scripts/screens.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const RAW = path.resolve(ROOT, '../heyvoca_app/docs/launch/store/raw_v2');
const OUT = path.join(ROOT, 'public/images/screens');
// 랜딩 이름 -> 원본 후보(앞의 것부터)
const SHOTS = {
  home: ['home'],
  choice: ['choice'],
  books: ['books'],
  stats: ['stats'],
  ja: ['ja'],
  ja_correct: ['ja_correct'],
  spell: ['spell_correct', 'spell'],
};

fs.mkdirSync(OUT, { recursive: true });
for (const [name, sources] of Object.entries(SHOTS)) {
  const src = sources.map((s) => path.join(RAW, `${s}.png`)).find((p) => fs.existsSync(p));
  if (!src) {
    console.log(`[screens] 없음: ${name}`);
    continue;
  }
  await sharp(src).resize({ width: 600 }).webp({ quality: 80 }).toFile(path.join(OUT, `${name}.webp`));
  console.log(`[screens] ${name} <- ${path.basename(src)}`);
}
