import * as React from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/Card";
import { cn } from "@/lib/cn";

const outcomes = [
  {
    title: "Comprehensive knowledge",
    description:
      "Master the fundamentals of Fiqh, ʿAqīdah, Tafsīr, Tajwīd, and Arabic with confidence and depth across all four semesters.",
  },
  {
    title: "Textual competency",
    description:
      "Read and understand classical Islamic texts in Arabic, with the ability to navigate traditional sources independently.",
  },
  {
    title: "Qurʾānic mastery",
    description:
      "Recite the Qurʾān with proper Tajwīd and develop a meaningful, enduring relationship with the sacred text.",
  },
  {
    title: "Teaching readiness",
    description:
      "Be prepared to teach foundational Islamic knowledge to others, whether in formal or informal settings.",
  },
  {
    title: "Critical thinking",
    description:
      "Apply Islamic principles to contemporary issues with wisdom, understanding context, nuance, and scholarly methodology.",
  },
  {
    title: "Spiritual growth",
    description:
      "Deepen your connection with Allāh through knowledge, practice, and the faithful application of learned principles.",
  },
];

export default function Program() {
  return (
    <div className="min-h-screen bg-bg pb-20 md:pb-0">

      <PageHeader
        title="Islamic studies program"
        description="A 2-year program designed to deepen your understanding of Islamic sciences through structured learning and expert guidance"
      />

      {/* VISION */}
      <section className="relative border-b border-border bg-surface2 py-16 md:py-24 overflow-hidden">
        <Container>
          <div>
            <SectionHeader
              title="Vision"
              description="To provide authentic Islamic education that combines traditional knowledge with contemporary understanding."
            />
          </div>

          <div
            className="mt-8 max-w-3xl">
            <Card>
              <CardContent>
                <p className="text-base leading-7 text-secondary md:text-lg">
                  Our program is built on the foundation of authentic Islamic
                  scholarship, drawing from centuries of traditional learning while
                  addressing the needs of modern students. We aim to cultivate a
                  deep understanding of Islamic sciences that empowers students to
                  apply knowledge with wisdom and compassion in their daily lives.
                </p>
              </CardContent>
            </Card>
          </div>
        </Container>
      </section>

      {/* PROGRAM OBJECTIVES */}
      <section className="border-b border-border bg-bg py-16 md:py-24">
        <Container>
          <div>
            <SectionHeader
              title="Program objectives"
              description="Clear learning outcomes designed to guide your educational journey from the first semester to the last."
            />
          </div>

          <div
            className="mt-8 max-w-3xl">
            <Card>
              <CardContent>
                <ul className="space-y-4">
                  {[
                    "Develop a comprehensive understanding of core Islamic sciences including Fiqh, ʿAqīdah, Tafsīr, Tajwīd, and Arabic",
                    "Build a strong foundation in traditional Islamic scholarship and methodology",
                    "Cultivate the ability to read and understand classical Islamic texts",
                    "Gain practical skills in applying Islamic knowledge to contemporary contexts",
                    "Foster a deep connection with the Qurʾān through proper recitation and understanding",
                    "Prepare students for advanced study or teaching roles in Islamic education",
                  ].map((objective, index) => (
                    <li key={index} className="border-b border-border pb-4 text-base leading-7 text-secondary last:border-b-0 last:pb-0">
                      {objective}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </Container>
      </section>

      {/* PROGRAM STRUCTURE */}
      <section className="relative border-b border-border bg-surface2 py-16 md:py-24 overflow-hidden">
        <Container>
          <div>
            <SectionHeader
              title="Program structure"
              description="A clear, progressive framework for your learning journey."
            />
          </div>

          <div
            className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Duration", value: "2 years" },
              { label: "Semesters", value: "4" },
              { label: "Core subjects", value: "Fiqh · ʿAqīdah · Tafsīr · Tajwīd · Arabic" },
              { label: "Assessments", value: "End of every semester" },
            ].map((stat, index) => (
              <div key={index}>
                <Card className="h-full ">
                  <CardContent>
                    <p className="mb-2 text-sm text-muted">
                      {stat.label}
                    </p>
                    <p className={cn(
                      "font-medium text-text",
                      stat.label === "Core subjects" ? "text-sm leading-relaxed" : "font-display text-2xl"
                    )}>
                      {stat.value}
                    </p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* END-OF-PROGRAM OUTCOMES */}
      <section className="border-b border-border bg-bg py-16 md:py-24">
        <Container>
          <div>
            <SectionHeader
              title="End-of-program outcomes"
              description="What you will achieve upon successful completion of the program."
            />
          </div>

          <div
            className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {outcomes.map((outcome, index) => (
              <div key={index}>
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="text-lg">{outcome.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="leading-relaxed">
                      {outcome.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* IJAZAH CALLOUT */}
      <section className="relative border-b border-border bg-surface2 py-16 md:py-24 overflow-hidden">
        <Container>
          <div
            className="max-w-3xl">
            <Card className="border-gold/40">
              <CardHeader>
                <CardTitle className="text-2xl">Ijāzah opportunity</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="max-w-prose text-base leading-7 text-secondary md:text-lg">
                  Students who successfully complete the program and meet all
                  academic and recitation standards may be eligible to receive an{" "}
                  <strong className="text-text">Ijāzah in Qurʾān Recitation</strong>.
                  This traditional certification is granted contingent upon
                  demonstrating mastery of Tajwīd rules, accurate memorization, and
                  meeting the rigorous standards set by our qualified instructors.
                  The Ijāzah represents a recognized chain of transmission (sanad)
                  connecting you to the authentic tradition of Qurʾānic recitation.
                </p>
              </CardContent>
            </Card>
          </div>
        </Container>
      </section>
    </div>
  );
}
