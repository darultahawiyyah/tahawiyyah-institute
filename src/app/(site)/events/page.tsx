import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = { title: "Events" };

// re-check once an hour so events move to "Past events" without a redeploy
export const revalidate = 3600;

interface EventItem {
  title: string;
  /** last day of the event, YYYY-MM-DD. It moves to past events after this day */
  endDate: string;
  /** date as shown to visitors */
  when: string;
  location?: string;
  description?: string;
  zoomUrl?: string;
  flyer?: { src: string; width: number; height: number; alt: string };
}

// ─── ADD FUTURE EVENTS HERE ───────────────────────────────────────────────────
const events: EventItem[] = [
  {
    title: "His Blessed Footsteps — A Rabīʿ al-Awwal Sīrah series",
    endDate: "2026-09-10",
    when: "Thursdays, August 20 to September 10, 2026 · After Maghrib",
    location: "Zoom (online)",
    description:
      "A 4-week Seerah program by Mawlānā Ibraheim on the life, character, and mission of Prophet Muhammad ﷺ.",
    zoomUrl: "https://us06web.zoom.us/j/82146015727",
    flyer: {
      src: "/his-blessed-footsteps-flyer.png",
      width: 1414,
      height: 2000,
      alt: "Flyer for His Blessed Footsteps, a Rabi al-Awwal Sirah series",
    },
  },
  {
    title: "A detailed dive into black magic (siḥr)",
    endDate: "2026-10-25",
    when: "Sunday, October 25, 2026 · After Maghrib",
    location: "Elmhurst Islamic Center",
    flyer: {
      src: "/Black Magic Program.png",
      width: 1280,
      height: 1600,
      alt: "Flyer for A Detailed Dive Into Black Magic with Maulana Arqam",
    },
  },
  {
    title: "Islamic studies program orientation",
    endDate: "2026-04-10",
    when: "Friday, April 10, 2026 · After Maghrib",
    location: "Madani Masjid",
    flyer: {
      src: "/PHOTO-2026-04-05-13-32-20.jpg",
      width: 1066,
      height: 1600,
      alt: "Flyer for the Islamic studies program orientation",
    },
  },
];
// ─────────────────────────────────────────────────────────────────────────────

function EventRow({ event, isPast }: { event: EventItem; isPast: boolean }) {
  return (
    <li className="grid gap-6 py-8 sm:grid-cols-[12rem_1fr]">
      {event.flyer ? (
        <a href={encodeURI(event.flyer.src)} className="self-start">
          <Image
            src={event.flyer.src}
            alt={event.flyer.alt}
            width={event.flyer.width}
            height={event.flyer.height}
            sizes="(min-width: 640px) 192px, 100vw"
            className="h-auto w-full max-w-xs rounded-lg border border-border"
          />
        </a>
      ) : (
        <div aria-hidden="true" />
      )}
      <div>
        <h3 className="font-display text-xl font-medium text-text">{event.title}</h3>
        <p className="mt-2 text-sm text-muted">{event.when}</p>
        {event.location && <p className="text-sm text-muted">{event.location}</p>}
        {event.description && (
          <p className="mt-3 max-w-xl leading-7 text-secondary">{event.description}</p>
        )}
        {event.zoomUrl && !isPast && (
          <a
            href={event.zoomUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-sm font-medium text-gold underline-offset-4 hover:underline"
          >
            Join on Zoom
          </a>
        )}
      </div>
    </li>
  );
}

export default function EventsPage() {
  // today in New York, as YYYY-MM-DD
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date());
  const upcoming = events
    .filter((e) => e.endDate >= today)
    .sort((a, b) => a.endDate.localeCompare(b.endDate));
  const past = events
    .filter((e) => e.endDate < today)
    .sort((a, b) => b.endDate.localeCompare(a.endDate));

  return (
    <>
      <PageHeader title="Events" description="Programs and gatherings, online and at local masaajid" />

      <section className="border-b border-border py-12 md:py-16">
        <Container>
          <SectionHeader title="Upcoming events" />
          {upcoming.length === 0 ? (
            <p className="mt-4 text-secondary">No upcoming events are scheduled right now</p>
          ) : (
            <ul className="mt-4 max-w-3xl divide-y divide-border">
              {upcoming.map((event) => (
                <EventRow key={event.title} event={event} isPast={false} />
              ))}
            </ul>
          )}
        </Container>
      </section>

      {past.length > 0 && (
        <section className="py-12 md:py-16">
          <Container>
            <SectionHeader title="Past events" />
            <ul className="mt-4 max-w-3xl divide-y divide-border">
              {past.map((event) => (
                <EventRow key={event.title} event={event} isPast />
              ))}
            </ul>
          </Container>
        </section>
      )}
    </>
  );
}
