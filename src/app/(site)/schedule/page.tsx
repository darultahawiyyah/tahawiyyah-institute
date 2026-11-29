import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Timetable } from "@/components/Timetable";
import { semesters } from "@/lib/schedule-data";
import { ChevronDown } from "lucide-react";

export default function Schedule() {
  return (
    <>
      <PageHeader
        title="Schedule"
        description="Classes run Monday, Tuesday, and Saturday, and each class is 40 minutes. Saturday classes are held in person at Masjid Ḥanafiyyah; all other classes are online."
      />

      <section className="border-b border-border py-12 md:py-16">
        <Container>
          <SectionHeader title="Weekly timetable" description="All times are Eastern Time (ET)" />
          <div className="mt-8 max-w-3xl space-y-4">
            {semesters.map((semester, i) => (
              <details
                key={semester.label}
                open={i === 0}
                className="group overflow-hidden rounded-xl border border-border bg-surface"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 -outline-offset-2 transition-colors hover:bg-surface2 sm:px-5 [&::-webkit-details-marker]:hidden">
                  <span className="font-display text-xl font-medium text-text">{semester.label}</span>
                  <ChevronDown
                    className="h-5 w-5 text-muted transition-transform group-open:rotate-180"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </summary>
                <div className="border-t border-border">
                  <Timetable sessions={semester.sessions} detailed />
                </div>
              </details>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted">
            Schedule subject to change. Students will be notified of any updates
          </p>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container>
          <SectionHeader title="Locations" />
          <dl className="mt-8 max-w-3xl divide-y divide-border border-y border-border">
            <div className="grid gap-1 py-4 sm:grid-cols-[14rem_1fr] sm:gap-4">
              <dt className="font-medium text-text">Masjid Ḥanafiyyah</dt>
              <dd className="text-secondary">Saturday in-person classes, in the afternoon</dd>
            </div>
            <div className="grid gap-1 py-4 sm:grid-cols-[14rem_1fr] sm:gap-4">
              <dt className="font-medium text-text">Shelter Rock Islamic Center</dt>
              <dd className="text-muted">Additional classes coming soon</dd>
            </div>
          </dl>
        </Container>
      </section>
    </>
  );
}
