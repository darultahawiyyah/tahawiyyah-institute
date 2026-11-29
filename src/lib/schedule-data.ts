// The single source for class days, times, teachers and locations.
// The home page, schedule, curriculum, course and teacher pages all read from here.

export const MASJID = "Masjid Ḥanafiyyah";
export const days = ["Monday", "Tuesday", "Saturday"] as const;

export interface Session {
  day: (typeof days)[number];
  start: string;
  end: string;
  name: string;
  arabic: string;
  courseCode: string | null;
  courseSlug: string | null;
  instructor: string;
  instructorSlug: string;
  isOnline: boolean;
}

function session(
  day: Session["day"],
  start: string,
  end: string,
  name: string,
  arabic: string,
  instructor: string,
  instructorSlug: string,
  courseCode: string | null = null,
): Session {
  return {
    day,
    start,
    end,
    name,
    arabic,
    instructor,
    instructorSlug,
    courseCode,
    courseSlug: courseCode ? courseCode.toLowerCase().replace(" ", "-") : null,
    isOnline: day !== "Saturday",
  };
}

export const semester1: Session[] = [
  session("Monday", "7:00", "7:40", "Fiqh", "فقه", "Mawlānā Abdurrahman Khan", "mawlana-abdurrahman-khan", "FQH 101"),
  session("Tuesday", "7:00", "7:40", "Naḥw", "نحو", "Mawlānā Ibraheem", "mawlana-ibraheem", "ARB 101"),
  session("Tuesday", "8:00", "8:40", "Ṣarf", "صرف", "Muftī Umair", "mufti-umair", "SAR 101"),
  session("Saturday", "2:30", "3:10", "Tafsīr", "تفسير", "Mawlānā Arqam", "mawlana-arqam", "TAF 101"),
  session("Saturday", "3:15", "3:55", "ʿAqīdah", "عقيدة", "Mawlānā Rohan", "mawlana-rohan", "AQD 101"),
  session("Saturday", "4:00", "4:40", "Tajwīd", "تجويد", "Mawlānā Rohan", "mawlana-rohan", "TAJ 101"),
];

export const semester2: Session[] = [
  session("Monday", "7:00", "7:40", "Fiqh", "فقه", "Mawlānā Fahim", "mawlana-fahim"),
  session("Tuesday", "7:00", "7:40", "Naḥw 102", "نحو", "Mawlānā Ibraheem", "mawlana-ibraheem"),
  session("Saturday", "2:30", "3:10", "Tajwīd", "تجويد", "Mawlānā Rohan", "mawlana-rohan"),
  session("Saturday", "3:15", "3:55", "Tafsīr", "تفسير", "Mawlānā Arqam", "mawlana-arqam"),
  session("Saturday", "4:00", "4:40", "Ṣarf", "صرف", "Mawlānā Arqam", "mawlana-arqam"),
  session("Saturday", "4:40", "5:20", "ʿAqīdah", "عقيدة", "Mawlānā Rohan", "mawlana-rohan"),
];

export const semesters = [
  { label: "Semester 1", sessions: semester1 },
  { label: "Semester 2", sessions: semester2 },
];

// every class meets in the afternoon or evening
export const timeRange = (x: Session) => `${x.start}–${x.end} PM`;

export const sessionFor = (slug: string) => semester1.find((x) => x.courseSlug === slug);

export const coursesTaughtBy = (instructorSlug: string) =>
  semesters.flatMap((sem) =>
    sem.sessions
      .filter((x) => x.instructorSlug === instructorSlug)
      .map((x) => `${x.name}, ${sem.label}`),
  );
