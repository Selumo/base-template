"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/shared/ui/primitives/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shared/ui/primitives/card";
import { Input } from "@/shared/ui/primitives/input";
import { Switch } from "@/shared/ui/primitives/switch";
import { Alert, AlertDescription, AlertTitle } from "@/shared/ui/primitives/alert";
import { useCopyToClipboard } from "@/shared/hooks/use-copy-to-clipboard";

/** 표준 SaaS 설정 페이지 배치 (프로필 + 알림 스위치 + Internal API 키 + 위험 구역) */
export function SettingsBlock() {
  const [notifyEmail, setNotifyEmail] = React.useState(true);
  const [notifyWebhook, setNotifyWebhook] = React.useState(true);
  const { copied, copy } = useCopyToClipboard();
  const sampleKey = "sk_internal_n8n_mcp_demo_key";

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>프로필 설정</CardTitle>
          <CardDescription>Google 계정으로 동기화된 기본 프로필 정보입니다.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">표시 이름</label>
            <Input defaultValue="Maker" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">이메일</label>
            <Input defaultValue="maker@example.com" disabled />
          </div>
        </CardContent>
        <CardFooter className="justify-end">
          <Button>변경사항 저장</Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>자동화 &amp; 알림</CardTitle>
          <CardDescription>n8n / MCP 예약작업 결과 및 에러 알림을 제어합니다.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium">이메일 요약 알림</p>
              <p className="text-xs text-muted-foreground">
                매일 오전 주요 지표를 요약해서 받습니다.
              </p>
            </div>
            <Switch
              checked={notifyEmail}
              onCheckedChange={setNotifyEmail}
              aria-label="이메일 요약 알림"
            />
          </div>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium">n8n / MCP Webhook 연동</p>
              <p className="text-xs text-muted-foreground">
                /api/internal/* 엔드포인트 호출을 허용합니다.
              </p>
            </div>
            <Switch
              checked={notifyWebhook}
              onCheckedChange={setNotifyWebhook}
              aria-label="Webhook 연동"
            />
          </div>
          <div className="flex items-center gap-2 pt-2">
            <Input value={sampleKey} readOnly />
            <Button
              variant="outline"
              size="icon"
              onClick={() => void copy(sampleKey)}
              aria-label="API 키 복사"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Alert variant="destructive">
        <AlertTitle>위험 구역 (Danger Zone)</AlertTitle>
        <AlertDescription className="mt-2 flex flex-wrap items-center justify-between gap-3">
          <span>계정을 삭제하면 모든 프로젝트 데이터와 세션이 영구적으로 제거됩니다.</span>
          <Button variant="destructive" size="sm">
            계정 삭제
          </Button>
        </AlertDescription>
      </Alert>
    </div>
  );
}
