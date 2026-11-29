import * as React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardContent } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { semester1Courses } from "@/lib/curriculum-data";
import { sessionFor } from "@/lib/schedule-data";

export default function Curriculum() {
  return (
    <div className="min-h-screen bg-bg pb-20 md:pb-0">

      <PageHeader
        title="Curriculum"
        description="Essential Islamic sciences with progressive depth and increasing complexity across four semesters"
      />

      {/* SEMESTER 1 */}
      <section className="relative border-b border-border bg-bg py-16 md:py-24">
        <Container>
          <div>
            <SectionHeader
              title="Semester 1"
              description="Year 1. Six core subjects, online and in person"
            />
          </div>

          <div
            className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {semester1Courses.map((course) => (
              <div key={course.slug}>
                <Link
                  href={`/curriculum/${course.slug}`}
                  className="group block h-full rounded-xl"
                >
                  <Card className="h-full transition-colors group-hover:border-gold/50">
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-sm tabular-nums text-muted">{course.code}</span>
                        <span lang="ar" dir="rtl" className="font-arabic text-2xl leading-[1.8] text-gold">
                          {sessionFor(course.slug)?.arabic}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="font-display text-xl font-medium leading-snug text-text">
                        {course.fullName}
                      </h3>

                      {/* Description preview */}
                      <p className="text-sm leading-relaxed text-muted line-clamp-2">
                        {course.description}
                      </p>

                      {/* Meta */}
                      <div className="space-y-1 border-t border-border pt-4 text-sm text-muted">
                        <p>{course.instructor ?? "Instructor to be announced"}</p>
                        <p className="tabular-nums">{course.schedule}</p>
                        <p>{course.location}</p>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ASSESSMENT NOTE */}
      <section className="border-b border-border bg-surface2 py-16 md:py-24">
        <Container>
          <div
            className="max-w-3xl">
            <Card>
              <CardContent>
                <p className="text-base leading-7 text-secondary">
                  <strong className="font-medium text-text">Assessment:</strong> Exams are
                  conducted at the end of every semester to evaluate student
                  progress and ensure mastery of the material. Successful
                  completion of all four semesters is required for program
                  completion.
                </p>
              </CardContent>
            </Card>
          </div>
        </Container>
      </section>
    </div>
  );
}
