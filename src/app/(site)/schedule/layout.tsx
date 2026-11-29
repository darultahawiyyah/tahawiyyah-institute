import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Schedule",
  description:
    "Weekly class schedule: Monday and Tuesday online, Saturday in person at Masjid Hanafiyyah.",
  openGraph: {
    title: "Schedule - Tahawiyyah Institute",
    description:
      "Monday and Tuesday classes online, Saturday classes in person at Masjid Hanafiyyah.",
  },
};

export default function ScheduleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

