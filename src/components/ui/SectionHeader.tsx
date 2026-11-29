import * as React from "react";
import { cn } from "@/lib/cn";

export interface SectionHeaderProps {
  title: string;
  description?: string;
  className?: string;
  centered?: boolean;
}

export function SectionHeader({ title, description, className, centered = false }: SectionHeaderProps) {
  return (
    <div className={cn("space-y-3", centered && "text-center", className)}>
      <h2 className="font-display text-3xl font-medium tracking-tight text-text">{title}</h2>
      {description && (
        <p className={cn("max-w-xl text-base leading-7 text-secondary", centered && "mx-auto")}>
          {description}
        </p>
      )}
    </div>
  );
}
