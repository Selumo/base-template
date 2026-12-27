import React from "react";
import { UmamiAnalytics } from "./umami";
import { ChatwootWidget } from "./chatwoot";

/**
 * 외부 서브 툴 통합 프로바이더 (Umami + Chatwoot)
 * 각 도구의 환경변수가 비어 있으면 렌더링되지 않으므로 로컬 개발에 영향을 주지 않습니다.
 */
export function IntegrationsProvider() {
  return (
    <>
      <UmamiAnalytics />
      <ChatwootWidget />
    </>
  );
}
