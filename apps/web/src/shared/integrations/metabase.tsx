import React from "react";

export interface MetabaseEmbedProps {
  /** 서버에서 서명된 Metabase Embed URL 또는 공개 대시보드 URL */
  iframeUrl?: string;
  title?: string;
  height?: number;
}

/**
 * Metabase BI 대시보드 임베드 컴포넌트
 *
 * TODO: 비공개 대시보드 임베드 시 packages/api에서 METABASE_SECRET_KEY로 JWT 토큰을 서명해
 * `${METABASE_SITE_URL}/embed/dashboard/${token}#bordered=false&titled=true` URL을 내려받으세요.
 */
export function MetabaseEmbed({
  iframeUrl = process.env.NEXT_PUBLIC_METABASE_EMBED_URL,
  title = "Metabase Analytics Dashboard",
  height = 640,
}: MetabaseEmbedProps) {
  if (!iframeUrl) {
    return (
      <div className="flex h-64 items-center justify-center rounded-xl border border-dashed border-border bg-muted/40 p-6 text-center text-sm text-muted-foreground">
        <div>
          <p className="font-medium text-foreground">Metabase 대시보드 미연결</p>
          <p className="mt-1 text-xs">
            .env에 NEXT_PUBLIC_METABASE_EMBED_URL 또는 서버 JWT 임베드 URL을 설정하면 표시됩니다.
          </p>
        </div>
      </div>
    );
  }

  return (
    <iframe
      src={iframeUrl}
      title={title}
      sandbox="allow-scripts"
      className="w-full rounded-xl border border-border bg-card"
      style={{ height }}
      allowTransparency
    />
  );
}
