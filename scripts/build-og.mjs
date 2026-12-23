// 빌드 시 OG 이미지를 satori로 생성한다.
// 결과물은 public/og-image.png (1200x630).
// 카피·디자인 변경 시 이 파일만 수정하고 `npm run build` 또는 `node scripts/build-og.mjs` 재실행.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const OUT = path.join(ROOT, 'public', 'og-image.png');
const FONT_CACHE_DIR = path.join(ROOT, 'node_modules', '.cache', 'og-fonts');
const FONT_URLS = {
  // Pretendard static OTF (satori는 OTF/TTF/WOFF 지원, woff2는 미지원)
  bold:    'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/packages/pretendard/dist/web/static/woff/Pretendard-Bold.woff',
  black:   'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/packages/pretendard/dist/web/static/woff/Pretendard-Black.woff',
  regular: 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/packages/pretendard/dist/web/static/woff/Pretendard-Regular.woff',
};

async function loadFont(name, url) {
  fs.mkdirSync(FONT_CACHE_DIR, { recursive: true });
  const cachePath = path.join(FONT_CACHE_DIR, `${name}.woff`);
  if (fs.existsSync(cachePath)) {
    return fs.readFileSync(cachePath);
  }
  console.log(`[og] fetching font: ${name}`);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Font fetch failed (${name}): ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(cachePath, buf);
  return buf;
}

async function main() {
  const [regular, bold, black] = await Promise.all([
    loadFont('regular', FONT_URLS.regular),
    loadFont('bold', FONT_URLS.bold),
    loadFont('black', FONT_URLS.black),
  ]);

  const toPng = async (name) =>
    `data:image/png;base64,${(await sharp(path.join(ROOT, 'public/images/hv', `${name}.webp`)).png().toBuffer()).toString('base64')}`;
  const bunny = await toPng('hero-bunny');

  const line = (text, style = {}) => ({ type: 'div', props: { style: { display: 'flex', ...style }, children: text } });
  const tree = {
    type: 'div',
    props: {
      style: { width: 1200, height: 630, display: 'flex', alignItems: 'center', backgroundColor: '#FBF7EF', padding: '0 80px', fontFamily: 'Pretendard', color: '#5B3A2E' },
      children: [
        {
          type: 'div',
          props: {
            style: { display: 'flex', flexDirection: 'column', width: 660 },
            children: [
              line('영어 · 일본어 단어 학습 앱', { fontSize: 28, fontWeight: 700, color: '#7F6253', marginBottom: 28 }),
              line('잊기 전에', { fontSize: 72, fontWeight: 900, lineHeight: 1.25 }),
              line('다시 만나는 단어장', { fontSize: 72, fontWeight: 900, lineHeight: 1.25, color: '#C45F3C' }),
              line('heyvoca.ghmate.com', { fontSize: 24, fontWeight: 400, color: '#7F6253', marginTop: 44 }),
            ],
          },
        },
        {
          type: 'div',
          props: {
            style: { display: 'flex', flex: 1, justifyContent: 'center' },
            children: [{ type: 'img', props: { src: bunny, width: 400, height: 419 } }],
          },
        },
      ],
    },
  };

  const svg = await satori(tree, {
    width: 1200,
    height: 630,
    fonts: [
      { name: 'Pretendard', data: regular, weight: 400, style: 'normal' },
      { name: 'Pretendard', data: bold, weight: 700, style: 'normal' },
      { name: 'Pretendard', data: black, weight: 900, style: 'normal' },
    ],
  });

  const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } });
  const rawPng = resvg.render().asPng();
  // 색감 보존하면서 압축 (sharp palette + 최대 compressionLevel)
  const png = await sharp(rawPng)
    .png({ palette: true, compressionLevel: 9, quality: 90, effort: 10 })
    .toBuffer();
  fs.writeFileSync(OUT, png);
  console.log(`[og] wrote ${OUT} (raw ${(rawPng.length / 1024).toFixed(1)} KB → ${(png.length / 1024).toFixed(1)} KB)`);
}

main().catch((err) => {
  console.error('[og] failed:', err);
  process.exit(1);
});
