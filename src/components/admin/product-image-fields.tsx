"use client";

import { UploadCloud } from "lucide-react";
import { useId, useRef, useState } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

function formatFileList(files: FileList | null) {
  if (!files?.length) return "";
  return Array.from(files)
    .map((file) => file.name)
    .join(", ");
}

function UploadDropzone({
  inputName,
  label,
  description,
  multiple = false
}: {
  inputName: string;
  label: string;
  description: string;
  multiple?: boolean;
}) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileNames, setFileNames] = useState("");

  return (
    <div
      className="rounded-lg border border-dashed bg-background p-4 transition-colors hover:border-primary/70"
      onDragOver={(event) => {
        event.preventDefault();
      }}
      onDrop={(event) => {
        event.preventDefault();
        if (!inputRef.current) return;
        inputRef.current.files = event.dataTransfer.files;
        setFileNames(formatFileList(event.dataTransfer.files));
      }}
    >
      <Label htmlFor={inputId} className="flex cursor-pointer items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
          <UploadCloud className="h-5 w-5" aria-hidden />
        </span>
        <span className="min-w-0">
          <span className="block font-medium">{label}</span>
          <span className="mt-1 block text-sm leading-6 text-muted-foreground">{description}</span>
          {fileNames ? <span className="mt-2 block truncate text-sm font-medium text-primary">{fileNames}</span> : null}
        </span>
      </Label>
      <Input
        ref={inputRef}
        id={inputId}
        name={inputName}
        type="file"
        accept="image/avif,image/jpeg,image/png,image/webp"
        multiple={multiple}
        className="sr-only"
        onChange={(event) => setFileNames(formatFileList(event.currentTarget.files))}
      />
    </div>
  );
}

export function ProductImageFields({
  primaryImageUrl,
  primaryImageAlt,
  galleryImages
}: {
  primaryImageUrl?: string;
  primaryImageAlt?: string;
  galleryImages?: string;
}) {
  return (
    <>
      <div className="grid gap-2 md:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="imageUrl">Primary image URL</Label>
          <Input id="imageUrl" name="imageUrl" type="url" defaultValue={primaryImageUrl} />
          <p className="text-xs text-muted-foreground">Keep using this if the image already has a public URL.</p>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="imageAlt">Image alt text</Label>
          <Input id="imageAlt" name="imageAlt" defaultValue={primaryImageAlt} />
          <p className="text-xs text-muted-foreground">Used for accessibility and SEO.</p>
        </div>
      </div>

      <UploadDropzone
        inputName="primaryImageFile"
        label="Upload primary image"
        description="Optional. Drag a WebP, JPG, PNG, or AVIF image here, or click to choose from your computer. This replaces the primary URL after save."
      />

      <div className="grid gap-2">
        <Label htmlFor="galleryImages">More product images</Label>
        <Textarea
          id="galleryImages"
          name="galleryImages"
          defaultValue={galleryImages}
          placeholder={
            "https://example.com/side-view.webp | Side view of the laptop\nhttps://example.com/package.webp | Laptop package contents"
          }
        />
        <p className="text-xs text-muted-foreground">
          One image per line. The primary image above remains first in the gallery.
        </p>
      </div>

      <UploadDropzone
        inputName="galleryImageFiles"
        label="Upload more product images"
        description="Optional. Drag multiple product images here, or click to select them. Uploaded images are added after the gallery URLs."
        multiple
      />
    </>
  );
}
