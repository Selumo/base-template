# Mobile Native App (Expo + NativeWind + React Native Reusables)

웹(`apps/web`)과 동일한 `@repo/api-client`, `@repo/shared` (Zod 스키마 · 42종 tweakcn 컬러 토큰 메타데이터)를 공유하는 Expo 네이티브 앱 슬롯입니다.

## 앱 초기화 & React Native Reusables 전체 컴포넌트 설치

```bash
# 1. Expo 앱 초기화 (NativeWind 포함)
pnpm dlx @react-native-reusables/cli@latest init

# 2. React Native Reusables 공식 오픈소스 컴포넌트 전체 설치
pnpm dlx @react-native-reusables/cli@latest add --all --styling-library nativewind
```

## 인증 & API 연동

- `@repo/api-client`의 `createApiClient({ baseUrl, getHeaders })`에 Expo `SecureStore`의 Bearer 토큰을 주입해 사용합니다.
- 백엔드(`packages/api`)의 Better Auth Google 소셜 로그인과 그대로 연동됩니다.
