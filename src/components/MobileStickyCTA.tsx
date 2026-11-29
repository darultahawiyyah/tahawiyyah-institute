"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { ButtonLink } from "@/components/ui/Button";

const marketingPages = ["/", "/program", "/curriculum", "/schedule", "/teachers"];

export function MobileStickyCTA() {
  const pathname = usePathname();
  if (!marketingPages.includes(pathname)) return null;

  return (
    <>
      {/* keeps the fixed bar from covering the end of the page */}
      <div className="on-dark h-[72px] bg-surface md:hidden" aria-hidden="true" />
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-surface px-4 py-3 md:hidden">
        <ButtonLink href="/apply" variant="primary" size="md" className="w-full">
          Apply now
        </ButtonLink>
      </div>
    </>
  );
}
