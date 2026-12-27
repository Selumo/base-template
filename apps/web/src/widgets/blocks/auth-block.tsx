import * as React from "react";
import { Sparkles } from "lucide-react";
import { Button } from "@/shared/ui/primitives/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/primitives/card";

export interface AuthBlockProps {
  brandName?: string;
  title?: string;
  description?: string;
  layout?: "centered" | "split";
  onGoogleSignIn?: () => void;
}

function GoogleIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.09A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.29a7.2 7.2 0 0 1 0-4.58V6.62H1.29a12 12 0 0 0 0 10.76l3.99-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.62l3.99 3.09c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

/** Google 소셜 로그인 전용 배치 블록 (Centered / Split) */
export function AuthBlock({
  brandName = "MyService",
  title = "간편하게 시작하기",
  description = "Google 계정 하나로 3초 만에 로그인하고 바로 서비스를 이용하세요.",
  layout = "centered",
  onGoogleSignIn,
}: AuthBlockProps) {
  const loginCard = (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <Sparkles className="h-5 w-5" />
        </div>
        <CardTitle className="text-xl">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button
          variant="outline"
          size="lg"
          className="w-full justify-center gap-3 font-medium"
          onClick={onGoogleSignIn}
        >
          <GoogleIcon />
          Google 계정으로 계속하기
        </Button>
        <p className="text-center text-xs text-muted-foreground">
          계속 진행하면 {brandName}의 이용약관 및 개인정보처리방침에 동의하게 됩니다.
        </p>
      </CardContent>
    </Card>
  );

  if (layout === "split") {
    return (
      <div className="grid min-h-[560px] w-full overflow-hidden rounded-2xl border border-border bg-background lg:grid-cols-2">
        <div className="flex flex-col justify-between bg-primary p-10 text-primary-foreground">
          <div className="flex items-center gap-2 text-lg font-bold">
            <Sparkles className="h-5 w-5" />
            {brandName}
          </div>
          <div className="space-y-3">
            <p className="text-2xl font-semibold leading-snug">
              “디자인 레퍼런스부터 배포까지, 반복 작업을 없애고 본질에만 집중하세요.”
            </p>
            <p className="text-sm opacity-80">Next.js · Hono · Turso · Expo Ready</p>
          </div>
        </div>
        <div className="flex items-center justify-center p-8">{loginCard}</div>
      </div>
    );
  }

  return (
    <div className="flex min-h-[460px] w-full items-center justify-center rounded-2xl bg-muted/40 p-6">
      {loginCard}
    </div>
  );
}
