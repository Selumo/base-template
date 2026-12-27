import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  ArrowRight,
  Bell,
  Calendar,
  Check,
  Copy,
  CreditCard,
  Download,
  FileText,
  Folder,
  Globe,
  Heart,
  Home,
  Inbox,
  Lock,
  LogOut,
  Mail,
  MessageSquare,
  Moon,
  Plus,
  Search,
  Settings,
  Share2,
  Shield,
  Sparkles,
  Star,
  Sun,
  Trash2,
  Upload,
  User,
  Zap,
} from "lucide-react";
import {
  ArrowRight as PhArrowRight,
  Bell as PhBell,
  Calendar as PhCalendar,
  Check as PhCheck,
  Copy as PhCopy,
  CreditCard as PhCreditCard,
  DownloadSimple as PhDownload,
  FileText as PhFileText,
  Folder as PhFolder,
  Globe as PhGlobe,
  Heart as PhHeart,
  House as PhHome,
  Tray as PhInbox,
  Lock as PhLock,
  SignOut as PhLogOut,
  EnvelopeSimple as PhMail,
  ChatCircle as PhMessage,
  Moon as PhMoon,
  Plus as PhPlus,
  MagnifyingGlass as PhSearch,
  Gear as PhSettings,
  ShareNetwork as PhShare,
  ShieldCheck as PhShield,
  Sparkle as PhSparkles,
  Star as PhStar,
  Sun as PhSun,
  Trash as PhTrash,
  UploadSimple as PhUpload,
  User as PhUser,
  Lightning as PhZap,
} from "@phosphor-icons/react";
import {
  IconArrowRight,
  IconBell,
  IconCalendar,
  IconCheck,
  IconCopy,
  IconCreditCard,
  IconDownload,
  IconFileText,
  IconFolder,
  IconGlobe,
  IconHeart,
  IconHome,
  IconInbox,
  IconLock,
  IconLogout,
  IconMail,
  IconMessage,
  IconMoon,
  IconPlus,
  IconSearch,
  IconSettings,
  IconShare,
  IconShieldCheck,
  IconSparkles,
  IconStar,
  IconSun,
  IconTrash,
  IconUpload,
  IconUser,
  IconBolt,
} from "@tabler/icons-react";
import { Badge } from "@/shared/ui/primitives/badge";
import { Button } from "@/shared/ui/primitives/button";
import { SearchInput } from "@/shared/ui/forms/search-input";
import { useCopyToClipboard } from "@/shared/hooks/use-copy-to-clipboard";

interface IconEntry {
  name: string;
  lucide: React.ComponentType<{ className?: string }>;
  lucideImport: string;
  phosphor: React.ComponentType<{
    className?: string;
    weight?: "thin" | "light" | "regular" | "bold" | "duotone";
  }>;
  phosphorImport: string;
  tabler: React.ComponentType<{ className?: string; stroke?: number }>;
  tablerImport: string;
}

const SIMPLE_ICONS: IconEntry[] = [
  {
    name: "Home",
    lucide: Home,
    lucideImport: "Home",
    phosphor: PhHome,
    phosphorImport: "House",
    tabler: IconHome,
    tablerImport: "IconHome",
  },
  {
    name: "Search",
    lucide: Search,
    lucideImport: "Search",
    phosphor: PhSearch,
    phosphorImport: "MagnifyingGlass",
    tabler: IconSearch,
    tablerImport: "IconSearch",
  },
  {
    name: "User",
    lucide: User,
    lucideImport: "User",
    phosphor: PhUser,
    phosphorImport: "User",
    tabler: IconUser,
    tablerImport: "IconUser",
  },
  {
    name: "Settings",
    lucide: Settings,
    lucideImport: "Settings",
    phosphor: PhSettings,
    phosphorImport: "Gear",
    tabler: IconSettings,
    tablerImport: "IconSettings",
  },
  {
    name: "Bell",
    lucide: Bell,
    lucideImport: "Bell",
    phosphor: PhBell,
    phosphorImport: "Bell",
    tabler: IconBell,
    tablerImport: "IconBell",
  },
  {
    name: "Plus",
    lucide: Plus,
    lucideImport: "Plus",
    phosphor: PhPlus,
    phosphorImport: "Plus",
    tabler: IconPlus,
    tablerImport: "IconPlus",
  },
  {
    name: "Check",
    lucide: Check,
    lucideImport: "Check",
    phosphor: PhCheck,
    phosphorImport: "Check",
    tabler: IconCheck,
    tablerImport: "IconCheck",
  },
  {
    name: "ArrowRight",
    lucide: ArrowRight,
    lucideImport: "ArrowRight",
    phosphor: PhArrowRight,
    phosphorImport: "ArrowRight",
    tabler: IconArrowRight,
    tablerImport: "IconArrowRight",
  },
  {
    name: "Sparkles",
    lucide: Sparkles,
    lucideImport: "Sparkles",
    phosphor: PhSparkles,
    phosphorImport: "Sparkle",
    tabler: IconSparkles,
    tablerImport: "IconSparkles",
  },
  {
    name: "Zap",
    lucide: Zap,
    lucideImport: "Zap",
    phosphor: PhZap,
    phosphorImport: "Lightning",
    tabler: IconBolt,
    tablerImport: "IconBolt",
  },
  {
    name: "Mail",
    lucide: Mail,
    lucideImport: "Mail",
    phosphor: PhMail,
    phosphorImport: "EnvelopeSimple",
    tabler: IconMail,
    tablerImport: "IconMail",
  },
  {
    name: "Message",
    lucide: MessageSquare,
    lucideImport: "MessageSquare",
    phosphor: PhMessage,
    phosphorImport: "ChatCircle",
    tabler: IconMessage,
    tablerImport: "IconMessage",
  },
  {
    name: "Inbox",
    lucide: Inbox,
    lucideImport: "Inbox",
    phosphor: PhInbox,
    phosphorImport: "Tray",
    tabler: IconInbox,
    tablerImport: "IconInbox",
  },
  {
    name: "Calendar",
    lucide: Calendar,
    lucideImport: "Calendar",
    phosphor: PhCalendar,
    phosphorImport: "Calendar",
    tabler: IconCalendar,
    tablerImport: "IconCalendar",
  },
  {
    name: "Folder",
    lucide: Folder,
    lucideImport: "Folder",
    phosphor: PhFolder,
    phosphorImport: "Folder",
    tabler: IconFolder,
    tablerImport: "IconFolder",
  },
  {
    name: "FileText",
    lucide: FileText,
    lucideImport: "FileText",
    phosphor: PhFileText,
    phosphorImport: "FileText",
    tabler: IconFileText,
    tablerImport: "IconFileText",
  },
  {
    name: "Upload",
    lucide: Upload,
    lucideImport: "Upload",
    phosphor: PhUpload,
    phosphorImport: "UploadSimple",
    tabler: IconUpload,
    tablerImport: "IconUpload",
  },
  {
    name: "Download",
    lucide: Download,
    lucideImport: "Download",
    phosphor: PhDownload,
    phosphorImport: "DownloadSimple",
    tabler: IconDownload,
    tablerImport: "IconDownload",
  },
  {
    name: "Copy",
    lucide: Copy,
    lucideImport: "Copy",
    phosphor: PhCopy,
    phosphorImport: "Copy",
    tabler: IconCopy,
    tablerImport: "IconCopy",
  },
  {
    name: "Share",
    lucide: Share2,
    lucideImport: "Share2",
    phosphor: PhShare,
    phosphorImport: "ShareNetwork",
    tabler: IconShare,
    tablerImport: "IconShare",
  },
  {
    name: "Trash",
    lucide: Trash2,
    lucideImport: "Trash2",
    phosphor: PhTrash,
    phosphorImport: "Trash",
    tabler: IconTrash,
    tablerImport: "IconTrash",
  },
  {
    name: "Lock",
    lucide: Lock,
    lucideImport: "Lock",
    phosphor: PhLock,
    phosphorImport: "Lock",
    tabler: IconLock,
    tablerImport: "IconLock",
  },
  {
    name: "Shield",
    lucide: Shield,
    lucideImport: "Shield",
    phosphor: PhShield,
    phosphorImport: "ShieldCheck",
    tabler: IconShieldCheck,
    tablerImport: "IconShieldCheck",
  },
  {
    name: "CreditCard",
    lucide: CreditCard,
    lucideImport: "CreditCard",
    phosphor: PhCreditCard,
    phosphorImport: "CreditCard",
    tabler: IconCreditCard,
    tablerImport: "IconCreditCard",
  },
  {
    name: "Globe",
    lucide: Globe,
    lucideImport: "Globe",
    phosphor: PhGlobe,
    phosphorImport: "Globe",
    tabler: IconGlobe,
    tablerImport: "IconGlobe",
  },
  {
    name: "Heart",
    lucide: Heart,
    lucideImport: "Heart",
    phosphor: PhHeart,
    phosphorImport: "Heart",
    tabler: IconHeart,
    tablerImport: "IconHeart",
  },
  {
    name: "Star",
    lucide: Star,
    lucideImport: "Star",
    phosphor: PhStar,
    phosphorImport: "Star",
    tabler: IconStar,
    tablerImport: "IconStar",
  },
  {
    name: "Sun",
    lucide: Sun,
    lucideImport: "Sun",
    phosphor: PhSun,
    phosphorImport: "Sun",
    tabler: IconSun,
    tablerImport: "IconSun",
  },
  {
    name: "Moon",
    lucide: Moon,
    lucideImport: "Moon",
    phosphor: PhMoon,
    phosphorImport: "Moon",
    tabler: IconMoon,
    tablerImport: "IconMoon",
  },
  {
    name: "LogOut",
    lucide: LogOut,
    lucideImport: "LogOut",
    phosphor: PhLogOut,
    phosphorImport: "SignOut",
    tabler: IconLogout,
    tablerImport: "IconLogout",
  },
];

type PackId = "lucide" | "phosphor" | "tabler";

function SimpleIconsCatalog() {
  const [pack, setPack] = React.useState<PackId>("lucide");
  const [phWeight, setPhWeight] = React.useState<"light" | "regular" | "duotone">("regular");
  const [query, setQuery] = React.useState("");
  const [lastCopied, setLastCopied] = React.useState("");
  const { copy } = useCopyToClipboard();

  const filtered = SIMPLE_ICONS.filter((i) => i.name.toLowerCase().includes(query.toLowerCase()));

  const handleCopy = (icon: IconEntry) => {
    const stmt =
      pack === "lucide"
        ? `import { ${icon.lucideImport} } from "lucide-react";`
        : pack === "phosphor"
          ? `import { ${icon.phosphorImport} } from "@phosphor-icons/react";`
          : `import { ${icon.tablerImport} } from "@tabler/icons-react";`;
    void copy(stmt);
    setLastCopied(stmt);
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold">Simple Icons Catalog (3대 오픈소스)</h1>
            <Badge variant="secondary">Lucide · Phosphor · Tabler</Badge>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            심플하고 가벼운 3대 아이콘 세트가 모두 설치되어 있습니다. 아이콘을 클릭하면 import
            코드가 복사됩니다.
          </p>
        </div>
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="아이콘 검색..."
          className="w-56"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {(["lucide", "phosphor", "tabler"] as const).map((id) => (
          <Button
            key={id}
            size="sm"
            variant={pack === id ? "default" : "outline"}
            onClick={() => setPack(id)}
          >
            {id === "lucide" ? "Lucide" : id === "phosphor" ? "Phosphor" : "Tabler"}
          </Button>
        ))}
        {pack === "phosphor" && (
          <div className="ml-2 flex items-center gap-1 rounded-lg border border-border p-1">
            {(["light", "regular", "duotone"] as const).map((w) => (
              <Button
                key={w}
                size="sm"
                variant={phWeight === w ? "secondary" : "ghost"}
                className="h-7 px-2.5 text-xs"
                onClick={() => setPhWeight(w)}
              >
                {w}
              </Button>
            ))}
          </div>
        )}
        {lastCopied && (
          <code className="ml-auto rounded bg-muted px-2.5 py-1 text-xs text-muted-foreground">
            복사됨: {lastCopied}
          </code>
        )}
      </div>

      <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 md:grid-cols-6">
        {filtered.map((item) => {
          const LucideIcon = item.lucide;
          const PhosphorIcon = item.phosphor;
          const TablerIcon = item.tabler;

          return (
            <button
              key={item.name}
              type="button"
              onClick={() => handleCopy(item)}
              className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/50 hover:bg-muted/50"
            >
              {pack === "lucide" && <LucideIcon className="h-5 w-5" />}
              {pack === "phosphor" && <PhosphorIcon className="h-5 w-5" weight={phWeight} />}
              {pack === "tabler" && <TablerIcon className="h-5 w-5" stroke={1.6} />}
              <span className="text-[11px] font-medium text-muted-foreground">{item.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

const meta: Meta = {
  title: "Foundation/Icons (Simple & Minimal)",
  component: SimpleIconsCatalog,
};

export default meta;

export const Catalog: StoryObj = {};
