import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        // 앱 디자인 토큰(heyvoca_app src/dom/themes.js). 아래 ink·sub 등은 약관·/go 페이지용.
        hv: {
          bg: '#FBF7EF',
          sheet: '#FFFDF7',
          card: '#FFFCF5',
          soft: '#FFF0D9',
          line: '#EEE2CE',
          ink: '#5B3A2E',
          'ink-2': '#7F6253',
          outline: '#6B4632',
          accent: '#C45F3C',
        },
        ink: '#0A0A0A',
        sub: '#5C5C5C',
        mute: '#8A8A8A',
        hairline: '#ECECEC',
        surface: '#F7F7F7',
        primary: {
          700: '#E63CB1',
          600: '#FF4FC6',
          500: '#FF70D4',
          100: '#FFE9F7',
        },
        accent: {
          blue: '#2E90FA',
          amber: '#F79009',
        },
        // 5단계 암기 상태 토큰 (heyvoca_front MemorizationStatus.jsx 출처)
        memory: {
          unlearned: '#9D835A',
          leaf: '#77CE4F',
          plant: '#38CE38',
          carrot: '#F68300',
          overdue: '#F26A6A',
        },
      },
      fontFamily: {
        sans: [
          'Pretendard Variable',
          'Pretendard',
          '-apple-system',
          'BlinkMacSystemFont',
          'system-ui',
          'Apple SD Gothic Neo',
          'Noto Sans KR',
          'sans-serif',
        ],
        hv: ['Jua', 'Pretendard Variable', 'sans-serif'],
      },
      fontSize: {
        'display-2xl': ['80px', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        'display-xl': ['64px', { lineHeight: '1.08', letterSpacing: '-0.03em' }],
        'display-lg': ['48px', { lineHeight: '1.12', letterSpacing: '-0.02em' }],
        'display-md': ['36px', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        'heading-lg': ['28px', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
        'heading-md': ['22px', { lineHeight: '1.4', letterSpacing: '-0.01em' }],
        'body-lg': ['18px', { lineHeight: '1.6' }],
        body: ['16px', { lineHeight: '1.7' }],
        'body-sm': ['14px', { lineHeight: '1.6' }],
        caption: ['13px', { lineHeight: '1.5', letterSpacing: '0.01em' }],
      },
      maxWidth: {
        content: '1200px',
        prose: '70ch',
      },
      spacing: {
        'section-y': '120px',
        'section-y-tight': '80px',
      },
      borderRadius: {
        card: '16px',
        field: '8px',
      },
      boxShadow: {
        ring: '0 0 0 4px rgba(214,113,79,0.4)',
        'hv-card': '0 3px 0 #EEE2CE',
        'hv-phone': '0 16px 32px -12px rgba(91,58,46,0.3)',
      },
      keyframes: {
        floatY: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        'float-y': 'floatY 5s ease-in-out infinite',
      },
    },
  },
  plugins: [typography],
};
