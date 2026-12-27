import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Upload } from "lucide-react";
import {
  TagsInput,
  TagsInputClear,
  TagsInputInput,
  TagsInputItem,
  TagsInputLabel,
  TagsInputList,
} from "@/shared/ui/primitives/tags-input";
import {
  FileUpload,
  FileUploadDropzone,
  FileUploadItem,
  FileUploadItemDelete,
  FileUploadItemMetadata,
  FileUploadItemPreview,
  FileUploadList,
  FileUploadTrigger,
} from "@/shared/ui/primitives/file-upload";
import { QRCode, QRCodeCanvas } from "@/shared/ui/primitives/qr-code";
import { Rating, RatingItem } from "@/shared/ui/primitives/rating";
import { Status, StatusIndicator, StatusLabel } from "@/shared/ui/primitives/status";
import { ColorSwatch } from "@/shared/ui/primitives/color-swatch";
import {
  CircularProgress,
  CircularProgressIndicator,
  CircularProgressRange,
  CircularProgressTrack,
  CircularProgressValueText,
} from "@/shared/ui/primitives/circular-progress";
import {
  Gauge,
  GaugeIndicator,
  GaugeRange,
  GaugeTrack,
  GaugeValueText,
} from "@/shared/ui/primitives/gauge";
import {
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineDescription,
  TimelineDot,
  TimelineHeader,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from "@/shared/ui/primitives/timeline";
import { Button } from "@/shared/ui/primitives/button";
import { Badge } from "@/shared/ui/primitives/badge";

function DiceUIShowcase() {
  const [tags, setTags] = React.useState(["Next.js", "Hono", "Turso", "Expo"]);
  const [files, setFiles] = React.useState<File[]>([]);
  const [rating, setRating] = React.useState(4);

  return (
    <div className="mx-auto max-w-5xl space-y-10">
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold">Dice UI (53종 전체 설치됨)</h1>
          <Badge variant="secondary">@diceui</Badge>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          <code>@diceui</code> 공식 레지스트리 전체 컴포넌트(Kanban, Sortable, Cropper, ColorPicker,
          QueryBuilder, MediaPlayer, Stepper, Tour 등 포함)가 <code>shared/ui/primitives/</code>에
          설치되어 있습니다.
        </p>
      </div>

      <section className="grid gap-6 md:grid-cols-3">
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-border bg-card p-6">
          <span className="text-sm font-semibold">QR Code</span>
          <QRCode value="https://myservice.app" size={140}>
            <QRCodeCanvas />
          </QRCode>
        </div>

        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-border bg-card p-6">
          <span className="text-sm font-semibold">Circular Progress</span>
          <CircularProgress value={76} size={96} thickness={8}>
            <CircularProgressIndicator>
              <CircularProgressTrack />
              <CircularProgressRange />
            </CircularProgressIndicator>
            <CircularProgressValueText />
          </CircularProgress>
        </div>

        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-border bg-card p-6">
          <span className="text-sm font-semibold">Gauge</span>
          <Gauge value={82} size={120}>
            <GaugeIndicator>
              <GaugeTrack />
              <GaugeRange />
            </GaugeIndicator>
            <GaugeValueText />
          </Gauge>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <div className="space-y-3 rounded-xl border border-border bg-card p-6">
          <span className="text-sm font-semibold">Status Indicators</span>
          <div className="flex flex-wrap gap-2">
            <Status variant="success">
              <StatusIndicator />
              <StatusLabel>Production</StatusLabel>
            </Status>
            <Status variant="warning">
              <StatusIndicator />
              <StatusLabel>Staging</StatusLabel>
            </Status>
            <Status variant="error">
              <StatusIndicator />
              <StatusLabel>Degraded</StatusLabel>
            </Status>
          </div>
        </div>

        <div className="space-y-3 rounded-xl border border-border bg-card p-6">
          <span className="text-sm font-semibold">Rating ({rating} / 5)</span>
          <Rating value={rating} onValueChange={setRating}>
            {Array.from({ length: 5 }, (_, i) => (
              <RatingItem key={i} />
            ))}
          </Rating>
        </div>

        <div className="space-y-3 rounded-xl border border-border bg-card p-6">
          <span className="text-sm font-semibold">Color Swatches</span>
          <div className="flex gap-2">
            <ColorSwatch color="#2563eb" />
            <ColorSwatch color="#10b981" />
            <ColorSwatch color="#7c3aed" />
            <ColorSwatch color="#c96442" />
            <ColorSwatch color="#e11d48" />
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="space-y-3 rounded-xl border border-border bg-card p-6">
          <TagsInput value={tags} onValueChange={setTags} editable addOnPaste>
            <TagsInputLabel>Tags Input</TagsInputLabel>
            <TagsInputList>
              {tags.map((tag) => (
                <TagsInputItem key={tag} value={tag}>
                  {tag}
                </TagsInputItem>
              ))}
              <TagsInputInput placeholder="태그 입력 후 Enter..." />
            </TagsInputList>
            <TagsInputClear asChild>
              <Button variant="outline" size="sm" className="mt-2">
                전체 지우기
              </Button>
            </TagsInputClear>
          </TagsInput>
        </div>

        <div className="space-y-3 rounded-xl border border-border bg-card p-6">
          <h2 className="text-sm font-semibold">File Upload</h2>
          <FileUpload value={files} onValueChange={setFiles} maxFiles={3} multiple>
            <FileUploadDropzone>
              <div className="flex flex-col items-center gap-2 py-4 text-center">
                <Upload className="h-6 w-6 text-muted-foreground" />
                <p className="text-sm font-medium">파일을 드래그하거나 선택하세요</p>
                <FileUploadTrigger className="inline-flex h-8 items-center rounded-md border border-input bg-background px-3 text-xs font-medium hover:bg-accent">
                  파일 선택
                </FileUploadTrigger>
              </div>
            </FileUploadDropzone>
            <FileUploadList>
              {files.map((file, i) => (
                <FileUploadItem key={`${file.name}-${i}`} value={file}>
                  <FileUploadItemPreview />
                  <FileUploadItemMetadata />
                  <FileUploadItemDelete className="rounded px-2 py-1 text-xs text-muted-foreground hover:bg-muted hover:text-foreground">
                    삭제
                  </FileUploadItemDelete>
                </FileUploadItem>
              ))}
            </FileUploadList>
          </FileUpload>
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card p-6">
        <h2 className="mb-4 text-sm font-semibold">Timeline</h2>
        <Timeline activeIndex={1}>
          <TimelineItem>
            <TimelineDot />
            <TimelineConnector />
            <TimelineContent>
              <TimelineHeader>
                <TimelineTime>Step 1</TimelineTime>
                <TimelineTitle>Storybook에서 컬러·폰트·블록 확정</TimelineTitle>
              </TimelineHeader>
              <TimelineDescription>42종 tweakcn 프리셋과 8종 폰트 조합</TimelineDescription>
            </TimelineContent>
          </TimelineItem>
          <TimelineItem>
            <TimelineDot />
            <TimelineConnector />
            <TimelineContent>
              <TimelineHeader>
                <TimelineTime>Step 2</TimelineTime>
                <TimelineTitle>로컬 libSQL + Hono API 개발</TimelineTitle>
              </TimelineHeader>
              <TimelineDescription>Coolify Docker 테스트 → Vercel + Turso 배포</TimelineDescription>
            </TimelineContent>
          </TimelineItem>
          <TimelineItem>
            <TimelineDot />
            <TimelineContent>
              <TimelineHeader>
                <TimelineTime>Step 3</TimelineTime>
                <TimelineTitle>Hono 독립 분리 &amp; Expo 앱 확장</TimelineTitle>
              </TimelineHeader>
              <TimelineDescription>비즈니스 로직 수정 없이 멀티 플랫폼 확장</TimelineDescription>
            </TimelineContent>
          </TimelineItem>
        </Timeline>
      </section>
    </div>
  );
}

const meta: Meta = {
  title: "UI/Dice UI (All 53 Official)",
  component: DiceUIShowcase,
};

export default meta;
export const Catalog: StoryObj = {};
