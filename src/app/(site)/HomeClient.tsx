import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Timetable } from "@/components/Timetable";
import { semester1 } from "@/lib/schedule-data";

const facts = [
  { label: "Length", value: "2 years, 4 semesters" },
  { label: "Core subjects", value: "6" },
  { label: "Scholars", value: "5+" },
  { label: "Certification", value: "Certificate opportunity upon completion" },
];

const highlights = [
  {
    title: "Comprehensive curriculum",
    description:
      "Covering Fiqh, ʿAqīdah, Tajwīd, Arabic, Ṣarf, and Tafsīr across four structured semesters — each building on the last.",
  },
  {
    title: "Expert instruction",
    description:
      "Learn directly from qualified scholars with authentic chains of transmission and years of dedicated teaching experience.",
  },
  {
    title: "Structured learning",
    description:
      "Progressive curriculum with clear milestones, regular assessments, and end-of-semester examinations to ensure mastery.",
  },
];

const audience = [
  "Muslims seeking structured, traditional Islamic education",
  "Students ready for a meaningful 2-year commitment",
  "Those seeking flexible online and in-person learning",
  "Learners interested in the classical Islamic sciences",
  "Individuals preparing for deeper religious study or teaching",
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="on-dark border-b-2 border-accent bg-bg py-12 md:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16">
            <div>
              <h1 className="font-display text-4xl font-medium leading-[1.1] tracking-tight text-text md:text-5xl">
                Study the classical Islamic sciences with qualified scholars
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-7 text-secondary">
                A two-year program in Fiqh, ʿAqīdah, Tajwīd, Naḥw, Ṣarf and Tafsīr. Monday and
                Tuesday evenings online, Saturday afternoons in person at Masjid Ḥanafiyyah.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/apply" variant="primary" size="lg">
                  Apply now
                </ButtonLink>
                <ButtonLink href="/curriculum" variant="outline" size="lg">
                  View curriculum
                </ButtonLink>
              </div>
              <p className="mt-4 text-sm text-muted">Semester 1 is for brothers</p>
            </div>

            <div className="on-light overflow-hidden rounded-2xl border border-t-4 border-accent bg-surface">
              <div className="flex items-baseline justify-between gap-4 border-b border-border px-4 py-4 sm:px-5">
                <h2 className="font-display text-xl font-medium text-text">Semester 1 week</h2>
                <Link
                  href="/schedule"
                  className="text-sm text-gold underline-offset-4 hover:underline"
                >
                  Full schedule
                </Link>
              </div>
              <Timetable sessions={semester1} />
              <p className="border-t border-border px-4 py-3 text-sm text-muted sm:px-5">
                Start times in Eastern Time, PM. Each class is 40 minutes
              </p>
            </div>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-border pt-8 md:mt-16 lg:grid-cols-[1.4fr_1fr_1fr_2fr]">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-sm text-muted">{fact.label}</dt>
                <dd className="mt-1 font-display text-lg font-medium text-text">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* PROGRAM HIGHLIGHTS */}
      <section className="border-b border-border bg-surface py-16 md:py-24">
        <Container>
          <SectionHeader
            title="Program highlights"
            description="Islamic education for serious students seeking authentic, structured knowledge."
          />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {highlights.map((h) => (
              <div key={h.title} className="border-t-2 border-accent pt-6">
                <h3 className="font-display text-xl font-medium text-text">{h.title}</h3>
                <p className="mt-3 text-base leading-7 text-secondary">{h.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* WHO IT'S FOR */}
      <section className="border-b border-border py-16 md:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeader
                title="Who it's for"
                description="This program is designed for students who are committed to deepening their understanding of Islam through structured, traditional learning."
              />
              <ButtonLink href="/program" variant="outline" size="md" className="mt-8">
                About the program
              </ButtonLink>
            </div>
            <ul className="divide-y divide-border border-y border-border">
              {audience.map((item) => (
                <li key={item} className="py-4 text-base leading-7 text-secondary">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* CURRICULUM PREVIEW */}
      <section className="on-dark border-y-2 border-accent bg-bg py-16 md:py-24">
        <Container>
          <SectionHeader
            title="Semester 1 subjects"
            description="A structured 2-year program covering essential Islamic sciences with progressive depth and complexity."
          />
          <ul className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3 lg:grid-cols-6">
            {semester1.map((course) => (
              <li key={course.courseSlug} className="bg-surface">
                <Link
                  href={`/curriculum/${course.courseSlug}`}
                  className="flex h-full flex-col items-center gap-2 px-4 py-6 text-center -outline-offset-2 transition-colors hover:bg-surface2"
                >
                  <span lang="ar" dir="rtl" className="font-arabic text-3xl leading-[1.8] text-gold">
                    {course.arabic}
                  </span>
                  <span className="text-sm text-text">{course.name}</span>
                </Link>
              </li>
            ))}
          </ul>
          <ButtonLink href="/curriculum" variant="outline" size="md" className="mt-8">
            View full curriculum
          </ButtonLink>
        </Container>
      </section>

      {/* FINAL CTA */}
      <section className="bg-surface2 py-16 md:py-24">
        <Container>
          <SectionHeader
            title="Apply to the program"
            description="Tell us about your previous studies and choose the full track or individual courses."
          />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/apply" variant="primary" size="lg">
              Apply now
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline" size="lg">
              Get in touch
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
