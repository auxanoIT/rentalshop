"use client";

import { useEffect, useRef, useState } from "react";

import { Input, type InputProps } from "@/components/ui/input";

function slugify(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}

type AutoSlugInputProps = Omit<InputProps, "value" | "onChange"> & {
  sourceInputId: string;
};

export function AutoSlugInput({ sourceInputId, defaultValue, ...props }: AutoSlugInputProps) {
  const [value, setValue] = useState(String(defaultValue ?? ""));
  const valueRef = useRef(value);
  const manualEditRef = useRef(Boolean(defaultValue));
  const lastGeneratedRef = useRef("");

  useEffect(() => {
    valueRef.current = value;
  }, [value]);

  useEffect(() => {
    const source = document.getElementById(sourceInputId) as HTMLInputElement | null;
    if (!source) return;

    const updateSlug = () => {
      const nextSlug = slugify(source.value);
      const currentValue = valueRef.current;
      const canAutoUpdate =
        !manualEditRef.current || currentValue.length === 0 || currentValue === lastGeneratedRef.current;

      if (!canAutoUpdate) return;

      lastGeneratedRef.current = nextSlug;
      setValue(nextSlug);
    };

    source.addEventListener("input", updateSlug);

    if (!valueRef.current) {
      updateSlug();
    }

    return () => source.removeEventListener("input", updateSlug);
  }, [sourceInputId]);

  return (
    <Input
      {...props}
      value={value}
      onChange={(event) => {
        manualEditRef.current = true;
        setValue(event.currentTarget.value);
      }}
    />
  );
}
