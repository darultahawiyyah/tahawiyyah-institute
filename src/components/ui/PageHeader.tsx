import * as React from "react";
import { Container } from "@/components/ui/Container";

export function PageHeader({ title, description }: { title: string; description?: string }) {
  return (
    <header className="on-dark border-b-2 border-accent bg-bg py-12 md:py-16">
      <Container>
        <h1 className="max-w-3xl font-display text-4xl font-medium tracking-tight text-text md:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-xl text-base leading-7 text-secondary md:text-lg">{description}</p>
        )}
      </Container>
    </header>
  );
}
