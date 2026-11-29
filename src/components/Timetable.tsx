import Link from "next/link";
import { MASJID, days, timeRange, type Session } from "@/lib/schedule-data";
import { cn } from "@/lib/cn";

function Row({ session, detailed }: { session: Session; detailed: boolean }) {
  const row = cn(
    "grid items-center gap-x-3 gap-y-1 px-4 py-3 sm:px-5",
    detailed
      ? "grid-cols-[1fr_auto] sm:grid-cols-[9rem_1fr_auto]"
      : "grid-cols-[2.5rem_1fr_auto]",
  );
  const body = (
    <>
      <span
        className={cn(
          "text-sm tabular-nums text-muted",
          detailed && "col-span-2 sm:col-span-1",
        )}
      >
        {detailed ? timeRange(session) : session.start}
      </span>
      <span className="min-w-0">
        <span className="block font-display text-base font-medium text-text">{session.name}</span>
        <span className="block text-sm text-muted">
          {session.instructor}
          {detailed && session.courseCode ? ` · ${session.courseCode}` : ""}
        </span>
      </span>
      <span lang="ar" dir="rtl" className="font-arabic text-xl leading-9 text-gold">
        {session.arabic}
      </span>
    </>
  );

  return (
    <li className="border-t border-border">
      {session.courseSlug ? (
        <Link
          href={`/curriculum/${session.courseSlug}`}
          className={cn(row, "-outline-offset-2 transition-colors hover:bg-surface2")}
        >
          {body}
        </Link>
      ) : (
        <div className={row}>{body}</div>
      )}
    </li>
  );
}

export function Timetable({
  sessions,
  detailed = false,
}: {
  sessions: Session[];
  detailed?: boolean;
}) {
  return (
    <div>
      {days.map((day) => {
        const list = sessions.filter((x) => x.day === day);
        if (list.length === 0) return null;
        return (
          <div key={day} className="border-t border-border first:border-t-0">
            <div className="on-dark flex flex-wrap items-baseline justify-between gap-x-4 bg-bg px-4 py-2 sm:px-5">
              <h3 className="text-sm font-medium text-text">{day}</h3>
              <p className="text-sm text-muted">
                {list[0].isOnline ? "Online" : `In person, ${MASJID}`}
              </p>
            </div>
            <ul>
              {list.map((session) => (
                <Row key={session.start} session={session} detailed={detailed} />
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
