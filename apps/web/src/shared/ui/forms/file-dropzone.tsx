"use client";

import * as React from "react";
import { UploadCloud } from "lucide-react";
import { cn } from "@/shared/lib/cn";

export interface FileDropzoneProps {
  label?: string;
  hint?: string;
  onFilesSelected?: (files: FileList) => void;
  className?: string;
}

/** Origin UI / Dice UI 스타일 파일 드롭존 */
export function FileDropzone({
  label = "파일을 드래그하거나 클릭해서 업로드",
  hint = "PNG, JPG, PDF (최대 10MB)",
  onFilesSelected,
  className,
}: FileDropzoneProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = React.useState(false);

  return (
    <div
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        if (e.dataTransfer.files.length > 0) {
          onFilesSelected?.(e.dataTransfer.files);
        }
      }}
      className={cn(
        "flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 text-center transition-colors",
        dragging
          ? "border-primary bg-accent/50"
          : "border-border hover:border-primary/60 hover:bg-muted/40",
        className
      )}
    >
      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
        <UploadCloud className="h-5 w-5" />
      </div>
      <p className="text-sm font-medium text-foreground">{label}</p>
      <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
      <input
        ref={inputRef}
        type="file"
        multiple
        className="hidden"
        onChange={(e) => e.target.files && onFilesSelected?.(e.target.files)}
      />
    </div>
  );
}
