import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Bell, Bold, Italic, Sparkles, Terminal, Underline } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/shared/ui/primitives/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/shared/ui/primitives/alert";
import { Avatar, AvatarFallback } from "@/shared/ui/primitives/avatar";
import { Badge } from "@/shared/ui/primitives/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/shared/ui/primitives/breadcrumb";
import { Button } from "@/shared/ui/primitives/button";
import { Calendar } from "@/shared/ui/primitives/calendar";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shared/ui/primitives/card";
import { Checkbox } from "@/shared/ui/primitives/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/ui/primitives/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/ui/primitives/dropdown-menu";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/shared/ui/primitives/hover-card";
import { Input } from "@/shared/ui/primitives/input";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/shared/ui/primitives/input-otp";
import { Kbd } from "@/shared/ui/primitives/kbd";
import { Label } from "@/shared/ui/primitives/label";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/shared/ui/primitives/pagination";
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/ui/primitives/popover";
import { Progress } from "@/shared/ui/primitives/progress";
import { RadioGroup, RadioGroupItem } from "@/shared/ui/primitives/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/primitives/select";
import { Separator } from "@/shared/ui/primitives/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/shared/ui/primitives/sheet";
import { Skeleton } from "@/shared/ui/primitives/skeleton";
import { Slider } from "@/shared/ui/primitives/slider";
import { Spinner } from "@/shared/ui/primitives/spinner";
import { Switch } from "@/shared/ui/primitives/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/primitives/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/primitives/tabs";
import { Textarea } from "@/shared/ui/primitives/textarea";
import { Toggle } from "@/shared/ui/primitives/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/shared/ui/primitives/toggle-group";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/ui/primitives/tooltip";

function CoreAndActions() {
  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Buttons, Badges, Kbd &amp; Spinner</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
          <Button size="sm">
            <Sparkles className="h-3.5 w-3.5" /> Small
          </Button>
          <Spinner />
          <Kbd>⌘K</Kbd>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Destructive</Badge>
        </div>
      </section>

      <Separator />

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Toggle &amp; Toggle Group</h2>
        <div className="flex flex-wrap items-center gap-4">
          <Toggle aria-label="Toggle bold">
            <Bold className="h-4 w-4" />
          </Toggle>
          <ToggleGroup type="multiple" variant="outline">
            <ToggleGroupItem value="bold" aria-label="Bold">
              <Bold className="h-4 w-4" />
            </ToggleGroupItem>
            <ToggleGroupItem value="italic" aria-label="Italic">
              <Italic className="h-4 w-4" />
            </ToggleGroupItem>
            <ToggleGroupItem value="underline" aria-label="Underline">
              <Underline className="h-4 w-4" />
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
      </section>

      <Separator />

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Alert, Progress, Skeleton &amp; Avatar</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Alert>
            <Terminal className="h-4 w-4" />
            <AlertTitle>shadcn/ui 공식 전체 컴포넌트 설치됨</AlertTitle>
            <AlertDescription>
              60+개 공식 컴포넌트가 primitives/에 준비되어 있습니다.
            </AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <Bell className="h-4 w-4" />
            <AlertTitle>주의 필요</AlertTitle>
            <AlertDescription>환경변수 미설정 시 개발 모드로 동작합니다.</AlertDescription>
          </Alert>
        </div>
        <Progress value={68} className="max-w-md" />
        <div className="flex items-center gap-4">
          <Avatar>
            <AvatarFallback>MK</AvatarFallback>
          </Avatar>
          <div className="space-y-2">
            <Skeleton className="h-4 w-48" />
            <Skeleton className="h-3 w-32" />
          </div>
        </div>
      </section>
    </div>
  );
}

function InputsAndForms() {
  const [date, setDate] = React.useState<Date | undefined>(() => new Date());
  const [sliderVal, setSliderVal] = React.useState([60]);

  return (
    <div className="mx-auto max-w-5xl grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>기본 입력 폼</CardTitle>
          <CardDescription>Input, Textarea, Select, Switch, Checkbox, RadioGroup</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="name">서비스명</Label>
            <Input id="name" placeholder="예: My Awesome SaaS" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="desc">설명</Label>
            <Textarea id="desc" placeholder="서비스 설명을 입력하세요..." />
          </div>
          <div className="space-y-1.5">
            <Label>배포 환경</Label>
            <Select defaultValue="vercel">
              <SelectTrigger>
                <SelectValue placeholder="선택" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="vercel">Vercel + Turso</SelectItem>
                <SelectItem value="coolify">Coolify Docker</SelectItem>
                <SelectItem value="expo">Expo Native</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="notify">알림 활성화</Label>
            <Switch id="notify" defaultChecked />
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="terms" defaultChecked />
            <Label htmlFor="terms">이용약관에 동의합니다</Label>
          </div>
          <RadioGroup defaultValue="google" className="flex gap-4">
            <div className="flex items-center gap-2">
              <RadioGroupItem value="google" id="r1" />
              <Label htmlFor="r1">Google 로그인</Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="apikey" id="r2" />
              <Label htmlFor="r2">API Key</Label>
            </div>
          </RadioGroup>
          <div className="space-y-2">
            <Label>Slider ({sliderVal[0]}%)</Label>
            <Slider value={sliderVal} onValueChange={setSliderVal} max={100} step={1} />
          </div>
          <div className="space-y-2">
            <Label>OTP 입력</Label>
            <InputOTP maxLength={6}>
              <InputOTPGroup>
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
                <InputOTPSlot index={3} />
                <InputOTPSlot index={4} />
                <InputOTPSlot index={5} />
              </InputOTPGroup>
            </InputOTP>
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full">저장하기</Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Calendar &amp; Accordion</CardTitle>
          <CardDescription>날짜 선택기와 아코디언</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="rounded-md border"
          />
          <Accordion type="single" collapsible defaultValue="item-1">
            <AccordionItem value="item-1">
              <AccordionTrigger>shadcn/ui 전체가 들어있나요?</AccordionTrigger>
              <AccordionContent>네, CLI로 공식 전체 컴포넌트를 설치해 두었습니다.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>테마가 자동 연동되나요?</AccordionTrigger>
              <AccordionContent>
                상단 툴바에서 42종 tweakcn 프리셋을 바꾸면 즉시 반영됩니다.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}

function OverlaysAndNavigation() {
  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">
          Overlays (Dialog, Sheet, Popover, Dropdown, Tooltip, HoverCard)
        </h2>
        <div className="flex flex-wrap gap-3">
          <Dialog>
            <DialogTrigger asChild>
              <Button>Open Dialog</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Dialog 예시</DialogTitle>
                <DialogDescription>공식 shadcn Dialog 컴포넌트입니다.</DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline">Open Sheet</Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>사이드 시트</SheetTitle>
                <SheetDescription>필터나 상세 패널에 자주 사용합니다.</SheetDescription>
              </SheetHeader>
            </SheetContent>
          </Sheet>

          <Popover>
            <PopoverTrigger asChild>
              <Button variant="secondary">Open Popover</Button>
            </PopoverTrigger>
            <PopoverContent className="w-64 text-sm">
              간단한 설정이나 옵션을 띄우는 Popover입니다.
            </PopoverContent>
          </Popover>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">Dropdown Menu</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>내 계정</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>프로필</DropdownMenuItem>
              <DropdownMenuItem>결제 관리</DropdownMenuItem>
              <DropdownMenuItem>로그아웃</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost">Hover Tooltip</Button>
            </TooltipTrigger>
            <TooltipContent>Tooltip 안내 메시지</TooltipContent>
          </Tooltip>

          <HoverCard>
            <HoverCardTrigger asChild>
              <Button variant="link">@base-template</Button>
            </HoverCardTrigger>
            <HoverCardContent className="text-sm">
              Next.js + Hono + Turso + Storybook 베이스 템플릿
            </HoverCardContent>
          </HoverCard>
        </div>
      </section>

      <Separator />

      <section className="space-y-4">
        <h2 className="text-lg font-semibold">
          Navigation &amp; Table (Breadcrumb, Tabs, Table, Pagination)
        </h2>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">홈</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#">프로젝트</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>상세</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <Tabs defaultValue="t1" className="max-w-lg">
          <TabsList>
            <TabsTrigger value="t1">개요</TabsTrigger>
            <TabsTrigger value="t2">로그</TabsTrigger>
            <TabsTrigger value="t3">설정</TabsTrigger>
          </TabsList>
          <TabsContent value="t1" className="rounded-lg border p-4 text-sm">
            개요 탭 콘텐츠 영역
          </TabsContent>
          <TabsContent value="t2" className="rounded-lg border p-4 text-sm">
            실행 로그 콘텐츠 영역
          </TabsContent>
          <TabsContent value="t3" className="rounded-lg border p-4 text-sm">
            환경 설정 콘텐츠 영역
          </TabsContent>
        </Tabs>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>패키지</TableHead>
              <TableHead>역할</TableHead>
              <TableHead className="text-right">상태</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="font-medium">@repo/api</TableCell>
              <TableCell>Hono + Better Auth</TableCell>
              <TableCell className="text-right">
                <Badge>Ready</Badge>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">@repo/db</TableCell>
              <TableCell>Drizzle + libSQL/Turso</TableCell>
              <TableCell className="text-right">
                <Badge variant="secondary">Ready</Badge>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>

        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" isActive>
                1
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">2</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </section>
    </div>
  );
}

const meta: Meta = {
  title: "UI/shadcn Official (All)",
};

export default meta;

export const CoreActionsAndFeedback: StoryObj = { render: () => <CoreAndActions /> };
export const InputsAndFormsCatalog: StoryObj = { render: () => <InputsAndForms /> };
export const OverlaysAndNavigationCatalog: StoryObj = { render: () => <OverlaysAndNavigation /> };
