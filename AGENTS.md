# heyvoca_landing

홈페이지와 약관·방침. Astro + Tailwind 정적 사이트, nginx 컨테이너.

```bash
npm install && npm run dev    # http://localhost:4321
npm run build
./deploy.sh                   # 서버에서 git pull 후 다시 빌드
```

- 핵심 문구는 "가장 간편한 단어 학습". 정보는 적게. 색은 앱 기본 테마이고 `tailwind.config.mjs` 의 `hv.*` 에 있다. 제목 Jua, 본문 Pretendard.
- 앱 화면 갱신: `heyvoca_app/docs/store/raw_v2/*.png` → `node scripts/screens.mjs`. 파비콘·SNS 이미지: `node ../heyvoca_app/docs/brand/sns/build.mjs --favicon`.
- 약관·방침은 `src/pages/` 에서 직접 고치고 시행일·부칙을 함께 바꾼다. **시행 7일 전(불리한 변경은 30일 전) 공지**를 약속하고 있으니 출시 일정에 미리 넣는다.
- 사업자 정보를 바꾸면 푸터와 약관을 모두 고친다.
- `nginx.conf` 의 `/privacy_policy.html` 연결은 구글 로그인 심사용이라 지우지 않는다.
