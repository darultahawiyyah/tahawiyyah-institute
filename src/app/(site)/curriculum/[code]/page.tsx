import * as React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Card, CardContent } from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { Divider } from "@/components/ui/Divider";
import { semester1Courses } from "@/lib/curriculum-data";
import { sessionFor } from "@/lib/schedule-data";

export default function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const resolvedParams = React.use(params);
  const course = semester1Courses.find((c) => c.slug === resolvedParams.code);

  if (!course) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-bg py-16 md:py-24">
      <Container>
        {/* Breadcrumb */}
        <nav
          className="mb-8"
          aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm text-muted">
            <li>
              <Link href="/curriculum" className="transition-colors hover:text-gold">
                Curriculum
              </Link>
            </li>
            <li aria-hidden="true">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </li>
            <li className="text-text font-medium">{course.code}</li>
          </ol>
        </nav>

        {/* Course Header */}
        <div
          className="mb-12">
          <p className="flex items-center gap-4">
            <span className="text-sm tabular-nums text-muted">{course.code}</span>
            <span lang="ar" dir="rtl" className="font-arabic text-3xl leading-[1.8] text-gold">
              {sessionFor(course.slug)?.arabic}
            </span>
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-medium tracking-tight text-text md:text-4xl">
            {course.fullName}
          </h1>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="space-y-10 lg:col-span-2">
            {/* Description */}
            <section>
              <h2 className="mb-4 font-display text-2xl font-medium text-text">Course description</h2>
              <Divider />
              <p className="mt-4 max-w-2xl text-base leading-7 text-secondary">
                {course.description}
              </p>
            </section>

            {/* Primary Texts */}
            <section>
              <h2 className="mb-4 font-display text-2xl font-medium text-text">Primary texts</h2>
              <Divider />
              <ul className="mt-4 space-y-2">
                {course.texts.map((text) => {
                  const isArabic = /^[\u0600-\u06FF]/.test(text);
                  return (
                    <li key={text} className="text-base text-secondary">
                      {text === "TBA" ? (
                        "To be announced"
                      ) : isArabic ? (
                        <span lang="ar" dir="rtl" className="inline-block font-arabic text-xl leading-9">
                          {text}
                        </span>
                      ) : (
                        text
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Course Info */}
            <div>
              <Card>
                <CardContent className="space-y-4">
                  <h3 className="text-lg font-semibold text-text">Course details</h3>

                  {/* Instructor */}
                  <div className="flex items-start gap-3">
                    <div>
                      <p className="text-sm text-muted">
                        Instructor
                      </p>
                      {course.instructor && course.instructorSlug ? (
                        <Link
                          href={`/teachers/${course.instructorSlug}`}
                          className="mt-0.5 text-sm font-medium text-gold transition-colors hover:text-gold2"
                        >
                          {course.instructor}
                        </Link>
                      ) : (
                        <p className="mt-0.5 text-sm text-muted">TBD</p>
                      )}
                    </div>
                  </div>

                  <Divider />

                  {/* Location */}
                  <div className="flex items-start gap-3">
                    <div>
                      <p className="text-sm text-muted">
                        Location
                      </p>
                      <p className="mt-0.5 text-sm text-text">{course.location}</p>
                    </div>
                  </div>

                  <Divider />

                  {/* Schedule */}
                  <div className="flex items-start gap-3">
                    <div>
                      <p className="text-sm text-muted">
                        Schedule
                      </p>
                      <p className="mt-0.5 text-sm text-text">{course.schedule}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Apply CTA */}
            <div>
              <Card>
                <CardContent>
                  <p className="mb-4 text-sm leading-relaxed text-muted">
                    Interested in taking this course? Apply to join the program.
                  </p>
                  <ButtonLink href="/apply" variant="primary" size="md" className="w-full text-center">
                    Apply now
                  </ButtonLink>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Back Link */}
        <div
          className="mt-16">
          <ButtonLink href="/curriculum" variant="outline" size="md">
            Back to curriculum
          </ButtonLink>
        </div>
      </Container>
    </div>
  );
}
