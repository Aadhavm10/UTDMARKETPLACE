"use client";

import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useCallback, useState, useEffect } from "react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchBar({
  value,
  onChange,
  placeholder = "Search listings...",
}: SearchBarProps) {
  const [local, setLocal] = useState(value);

  useEffect(() => {
    setLocal(value);
  }, [value]);

  const debounce = useCallback(
    (fn: (v: string) => void, ms: number) => {
      let timer: ReturnType<typeof setTimeout>;
      return (v: string) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(v), ms);
      };
    },
    []
  );

  const debouncedOnChange = useCallback(debounce(onChange, 300), [onChange, debounce]);

  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        value={local}
        onChange={(e) => {
          setLocal(e.target.value);
          debouncedOnChange(e.target.value);
        }}
        placeholder={placeholder}
        className="pl-9"
      />
    </div>
  );
}
