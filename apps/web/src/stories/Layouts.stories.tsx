import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Download, Layers, MousePointer, Plus, Search, Sparkles, Square, Type } from "lucide-react";
import { Badge } from "@/shared/ui/primitives/badge";
import { Button } from "@/shared/ui/primitives/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/primitives/card";
import { Input } from "@/shared/ui/primitives/input";
import { Label } from "@/shared/ui/primitives/label";
import { Textarea } from "@/shared/ui/primitives/textarea";
import {
  ArticleLayout,
  CenteredLayout,
  FormLayout,
  FormRow,
  FormSection,
  LegalDocumentLayout,
  ListDetailLayout,
  PageHeader,
  PageShell,
  SettingsLayout,
  SplitViewLayout,
  ToolbarLayout,
  WorkspaceLayout,
} from "@/widgets/layouts/page-layouts";
import { SuccessCheckMotion } from "@/shared/motion/graphics";

const meta: Meta = {
  title: "Layouts/Page Layouts (10 Patterns)",
};

export default meta;

/** 1. 3단 리사이저블 에디터/AI 스튜디오 워크스페이스 */
export const WorkspaceEditor: StoryObj = {
  render: () => (
    <WorkspaceLayout
      toolbar={
        <>
          <span className="flex items-center gap-1.5 text-sm font-semibold">
            <Sparkles className="h-4 w-4 text-primary" /> AI Studio Workspace
          </span>
          <Badge variant="secondary">Draft</Badge>
          <div className="ml-auto flex items-center gap-2">
            <Button size="sm" variant="outline">
              미리보기
            </Button>
            <Button size="sm">
              <Download className="h-3.5 w-3.5" /> 내보내기
            </Button>
          </div>
        </>
      }
      tools={
        <>
          {[MousePointer, Square, Type, Layers].map((Icon, i) => (
            <Button
              key={i}
              size="icon"
              variant={i === 0 ? "secondary" : "ghost"}
              className="h-8 w-8"
            >
              <Icon className="h-4 w-4" />
            </Button>
          ))}
        </>
      }
      canvas={
        <div className="flex h-full items-center justify-center">
          <div className="flex h-80 w-full max-w-md flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card p-6 text-center shadow-sm">
            <p className="text-base font-semibold">메인 캔버스 영역</p>
            <p className="mt-1 text-xs text-muted-foreground">
              우측 리사이즈 핸들을 드래그해 인스펙터 폭을 조절할 수 있습니다.
            </p>
          </div>
        </div>
      }
      inspector={
        <div className="space-y-4">
          <h3 className="text-sm font-semibold">속성 인스펙터</h3>
          <div className="space-y-1.5">
            <Label>제목</Label>
            <Input defaultValue="랜딩 히어로 배너" />
          </div>
          <div className="space-y-1.5">
            <Label>프롬프트 / 메모</Label>
            <Textarea defaultValue="모던하고 미니멀한 톤앤매너로 생성" />
          </div>
        </div>
      }
      floatingActions={
        <>
          <Button size="sm" variant="ghost">
            되돌리기
          </Button>
          <Button size="sm">AI 생성 실행</Button>
        </>
      }
      statusbar={
        <>
          <span>100%</span>
          <span>1080 × 1920</span>
          <span className="ml-auto">저장됨</span>
        </>
      }
    />
  ),
};

/** 2. 마스터-디테일 2단 리스트 (인박스 / CS / 어드민) */
function ListDetailDemo() {
  const items = [
    {
      id: "1",
      title: "Google OAuth 로그인 문의",
      sender: "user1@example.com",
      body: "로그인 후 리다이렉트 경로 확인 요청드립니다.",
    },
    {
      id: "2",
      title: "Pro 플랜 세금계산서 발행",
      sender: "billing@company.kr",
      body: "이번 달 결제 건 세금계산서 발급 부탁드립니다.",
    },
    {
      id: "3",
      title: "n8n Webhook 연동 가이드",
      sender: "dev@startup.io",
      body: "/api/internal/webhook 헤더 인증 방식 문의합니다.",
    },
  ];
  const [selectedId, setSelectedId] = React.useState("1");
  const selected = items.find((i) => i.id === selectedId);

  return (
    <ListDetailLayout
      listHeader={
        <div className="flex items-center gap-2">
          <Search className="h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="문의 검색..."
            className="h-8 border-none bg-transparent shadow-none"
          />
        </div>
      }
      list={
        <div className="divide-y divide-border">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`w-full cursor-pointer px-4 py-3.5 text-left transition-colors hover:bg-muted/50 ${
                selectedId === item.id ? "bg-accent/60" : ""
              }`}
            >
              <p className="text-sm font-semibold">{item.title}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{item.sender}</p>
            </button>
          ))}
        </div>
      }
      detailHeader={<span className="text-sm font-semibold">{selected?.title}</span>}
      detail={
        selected && (
          <div className="space-y-4">
            <Badge variant="secondary">{selected.sender}</Badge>
            <p className="text-sm leading-relaxed">{selected.body}</p>
            <Textarea placeholder="답변 작성..." />
            <Button size="sm">답변 전송</Button>
          </div>
        )
      }
      onBack={() => setSelectedId("")}
    />
  );
}

export const MasterDetailInbox: StoryObj = {
  render: () => <ListDetailDemo />,
};

/** 3. 좌우 50:50 리사이저블 분할 뷰 (에디터 + 실시간 프리뷰) */
export const SplitViewEditorPreview: StoryObj = {
  render: () => (
    <SplitViewLayout
      left={
        <div className="space-y-3">
          <h3 className="text-sm font-semibold">Markdown / JSON 입력</h3>
          <Textarea
            className="min-h-96 font-mono text-xs"
            defaultValue={
              "# 서비스 공지사항\n\n- Next.js + Hono + Turso 베이스\n- 42종 tweakcn 컬러 프리셋 지원"
            }
          />
        </div>
      }
      right={
        <div className="space-y-3">
          <Badge variant="secondary">Live Preview</Badge>
          <h2 className="text-2xl font-bold">서비스 공지사항</h2>
          <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
            <li>Next.js + Hono + Turso 베이스</li>
            <li>42종 tweakcn 컬러 프리셋 지원</li>
          </ul>
        </div>
      }
    />
  ),
};

/** 4. 블로그 / 문서 / 가이드 아티클 레이아웃 + 우측 TOC */
export const ArticleWithTOC: StoryObj = {
  render: () => (
    <ArticleLayout
      header={
        <>
          <Badge variant="secondary" className="w-fit">
            Architecture Guide
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight">
            Hono를 Next.js에서 독립 서버로 분리하는 법
          </h1>
          <p className="text-sm text-muted-foreground">2026-12-27 · 5분 읽기</p>
        </>
      }
      toc={
        <>
          <p className="font-semibold text-foreground">이 문서의 목차</p>
          <ul className="space-y-1.5 text-muted-foreground">
            <li>1. Web Standard 원칙</li>
            <li>2. packages/api 분리</li>
            <li>3. 환경변수 전환</li>
          </ul>
        </>
      }
      footer={
        <p className="text-xs text-muted-foreground">
          도움이 되셨나요? Chatwoot으로 피드백을 남겨주세요.
        </p>
      }
    >
      <p>
        초기에는 Vercel 단일 배포로 속도를 극대화하고, 트래픽이 증가하면 비즈니스 로직 수정 없이{" "}
        <code>apps/api</code> 래퍼만 추가해 독립 서버로 분리할 수 있습니다.
      </p>
      <p>
        <code>packages/api-client</code>는 웹과 Expo 네이티브 앱에서 동일한 Hono RPC 타입을
        공유합니다.
      </p>
    </ArticleLayout>
  ),
};

/** 5. 좌측 설명 + 우측 폼 섹션 레이아웃 + 하단 Sticky 액션바 */
export const TwoColumnForm: StoryObj = {
  render: () => (
    <FormLayout
      onSubmit={(e) => e.preventDefault()}
      actions={
        <>
          <Button type="button" variant="outline">
            취소
          </Button>
          <Button type="submit">변경사항 저장</Button>
        </>
      }
    >
      <FormSection title="서비스 기본 정보" description="SEO 메타데이터와 OpenGraph에 반영됩니다.">
        <FormRow columns={2}>
          <div className="space-y-1.5">
            <Label>서비스명</Label>
            <Input defaultValue="MyService" />
          </div>
          <div className="space-y-1.5">
            <Label>도메인</Label>
            <Input defaultValue="https://myservice.app" />
          </div>
        </FormRow>
        <div className="space-y-1.5">
          <Label>한 줄 소개</Label>
          <Textarea defaultValue="아이디어를 하루 만에 프로덕션으로" />
        </div>
      </FormSection>
      <FormSection title="외부 자동화 연동" description="n8n 및 MCP 호출용 시크릿을 관리합니다.">
        <div className="space-y-1.5">
          <Label>Webhook URL</Label>
          <Input defaultValue="https://n8n.example.com/webhook/trigger" />
        </div>
      </FormSection>
    </FormLayout>
  ),
};

/** 6. PageShell + PageHeader + ToolbarLayout + SettingsLayout + CenteredLayout */
export const ShellAndToolbar: StoryObj = {
  render: () => (
    <PageShell
      header={
        <PageHeader
          eyebrow="WORKSPACE / PROJECTS"
          title="프로젝트 보드"
          description="PageShell + PageHeader + ToolbarLayout 조합 예시"
          actions={
            <Button>
              <Plus className="h-4 w-4" /> 새 프로젝트
            </Button>
          }
        />
      }
    >
      <ToolbarLayout
        toolbar={
          <>
            <div className="flex items-center gap-2">
              <Badge>전체 12</Badge>
              <Badge variant="secondary">배포됨 8</Badge>
              <Badge variant="outline">준비중 4</Badge>
            </div>
            <Input placeholder="필터..." className="h-8 w-48" />
          </>
        }
      >
        <div className="grid gap-4 sm:grid-cols-3">
          {["AI 스튜디오", "자동화 허브", "모바일 앱"].map((name) => (
            <Card key={name}>
              <CardHeader>
                <CardTitle className="text-base">{name}</CardTitle>
                <CardDescription>Vercel + Turso</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </ToolbarLayout>
    </PageShell>
  ),
};

export const SettingsSidebarLayout: StoryObj = {
  render: () => (
    <SettingsLayout
      nav={
        <>
          {["일반", "팀 & 권한", "결제", "n8n / MCP API", "알림"].map((item, i) => (
            <Button
              key={item}
              variant={i === 0 ? "secondary" : "ghost"}
              className="w-full justify-start"
            >
              {item}
            </Button>
          ))}
        </>
      }
    >
      <Card>
        <CardHeader>
          <CardTitle>일반 설정</CardTitle>
          <CardDescription>좌측 설정 네비게이션 + 우측 설정 카드 레이아웃</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Input defaultValue="MyService Workspace" />
          <Button size="sm">저장</Button>
        </CardContent>
      </Card>
    </SettingsLayout>
  ),
};

export const CenteredResult: StoryObj = {
  render: () => (
    <CenteredLayout>
      <Card className="p-8 text-center">
        <div className="mx-auto mb-4 w-fit">
          <SuccessCheckMotion />
        </div>
        <h2 className="text-xl font-bold">배포가 완료되었습니다</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Vercel 프로덕션 환경과 Turso DB 연결이 정상적으로 확인되었습니다.
        </p>
        <Button className="mt-6 w-full">대시보드로 이동</Button>
      </Card>
    </CenteredLayout>
  ),
};

export const LegalTermsAndPrivacy: StoryObj = {
  render: () => (
    <LegalDocumentLayout
      title="서비스 이용약관 (템플릿)"
      effectiveDate="2026-12-27"
      sections={[
        {
          id: "purpose",
          heading: "제1조 (목적)",
          body: "본 약관은 회사가 제공하는 웹 및 모바일 서비스의 이용 조건과 절차, 권리 및 의무 사항을 규정함을 목적으로 합니다.",
        },
        {
          id: "account",
          heading: "제2조 (계정 및 Google 소셜 로그인)",
          body: "이용자는 Google 계정을 통해 간편하게 가입 및 로그인할 수 있으며, 계정 관리 책임은 이용자 본인에게 있습니다.",
        },
        {
          id: "privacy",
          heading: "제3조 (개인정보 보호)",
          body: "회사는 관련 법령에 따라 이용자의 개인정보를 안전하게 보호하며, 세부 사항은 개인정보처리방침을 따릅니다.",
        },
      ]}
    />
  ),
};
