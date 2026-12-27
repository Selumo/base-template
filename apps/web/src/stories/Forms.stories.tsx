import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { SearchInput } from "@/shared/ui/forms/search-input";
import { TagInput } from "@/shared/ui/forms/tag-input";
import { FileDropzone } from "@/shared/ui/forms/file-dropzone";

function FormsCatalog() {
  const [search, setSearch] = React.useState("");
  const [tags, setTags] = React.useState(["Next.js", "Hono", "Turso", "Expo"]);

  return (
    <div className="mx-auto max-w-xl space-y-8">
      <div className="space-y-2">
        <h3 className="text-sm font-semibold">SearchInput (Origin UI style)</h3>
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="컴포넌트 또는 프로젝트 검색..."
        />
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-semibold">TagInput (Origin UI style)</h3>
        <TagInput tags={tags} onChange={setTags} />
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-semibold">FileDropzone</h3>
        <FileDropzone />
      </div>
    </div>
  );
}

const meta: Meta = {
  title: "UI/Forms (Origin UI style)",
  component: FormsCatalog,
};

export default meta;
type Story = StoryObj;

export const Catalog: Story = {};
