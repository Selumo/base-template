# [기능명] 출시 체크리스트 & 회고 (Release & Re-plan)

---

## 1. 배포 전 체크리스트
- [ ] **DB:** Turso 프로덕션 마이그레이션(`pnpm db:migrate`) 완료
- [ ] **Auth:** Google OAuth 프로덕션 리다이렉트 URI 등록
- [ ] **테스트 배포:** Coolify Docker (`docker/Dockerfile.web`, `/api/health` 200 OK) 검증
- [ ] **프로덕션 배포:** Vercel 환경변수 등록 및 배포 완료
- [ ] **SEO / GEO / AEO:** `og-image.png`, `robots.txt`, `sitemap.xml`, `llms.txt`, JSON-LD 확인
- [ ] **서브 툴:** GlitchTip 에러 수신, Umami 페이지뷰/이벤트, Chatwoot 위젯, Metabase 연결 확인

---

## 2. 출시 후 회고 & 리플래닝 (Reflection & Refinement)
- **잘 된 점 (Keep):**
- **문제가 된 점 (Problem):**
- **하네스/템플릿 개선 (Try — 같은 실수 재발 방지):**
  - (에이전트나 개발 과정에서 반복된 실수가 있다면 `.agent/rules/` 또는 린터/테스트에 추가)
