export const FONT_PRESETS = [
  {
    id: "pretendard",
    label: "Pretendard",
    category: "Sans-serif (기본)",
    description: "가장 범용적인 한글/영문 UI 표준 산세리프",
    fontFamily: '"Pretendard Variable", "Pretendard", -apple-system, sans-serif',
  },
  {
    id: "wanted-sans",
    label: "Wanted Sans",
    category: "Geometric Sans",
    description: "트렌디한 스타트업 · 핀테크 프로덕트 느낌의 산세리프",
    fontFamily: '"Wanted Sans Variable", "Wanted Sans", sans-serif',
  },
  {
    id: "suit",
    label: "SUIT",
    category: "Modern UI Sans",
    description: "단정하고 또렷한 앱/웹 인터페이스 전용 산세리프",
    fontFamily: '"SUIT Variable", "SUIT", sans-serif',
  },
  {
    id: "noto-sans-kr",
    label: "Noto Sans KR",
    category: "Standard Gothic",
    description: "구글 표준 고딕, 안정적인 정보 전달형 서비스에 적합",
    fontFamily: '"Noto Sans KR", sans-serif',
  },
  {
    id: "ibm-plex-sans-kr",
    label: "IBM Plex Sans KR",
    category: "Tech / Corporate",
    description: "개발자 도구 · B2B 대시보드에 어울리는 단단한 테크 서체",
    fontFamily: '"IBM Plex Sans KR", sans-serif',
  },
  {
    id: "nanum-myeongjo",
    label: "Nanum Myeongjo",
    category: "Editorial Serif",
    description: "매거진 · 아티클 · 감성 브랜딩에 어울리는 명조 서체",
    fontFamily: '"Nanum Myeongjo", serif',
  },
  {
    id: "gmarket-sans",
    label: "Gmarket Sans",
    category: "Display / Marketing",
    description: "강한 임팩트가 필요한 랜딩 히어로 · 프로모션용 서체",
    fontFamily: '"GmarketSansMedium", "Pretendard", sans-serif',
  },
  {
    id: "jetbrains-mono",
    label: "JetBrains Mono",
    category: "Monospace",
    description: "개발자 콘솔 · API 문서 · 데이터 테이블용 고정폭 서체",
    fontFamily: '"JetBrains Mono", "Pretendard", monospace',
  },
] as const;

export type FontPresetId = (typeof FONT_PRESETS)[number]["id"];
