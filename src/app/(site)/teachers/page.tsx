import * as React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardContent } from "@/components/ui/Card";

const teachers = [
  {
    slug: "mawlana-arqam",
    name: "Mawlānā Arqam Masroor",
    title: "Instructor — Ṣarf & Qurʾān",
    courses: ["SAR 101", "TAF 101"],
    summary:
      "Mawlānā Arqam Masroor is an Islamic studies scholar and educator based in New York, specializing in classical Arabic sciences and Qurʾānic studies, and currently pursuing a postgraduate specialization in Islamic law.",
  },
  {
    slug: "mawlana-abdurrahman-khan",
    name: "Mawlānā Abdurrahman Khan",
    title: "Instructor — Fiqh | Administration",
    courses: ["FQH 101"],
    summary:
      "Mawlānā Abdurrahman Khan is a scholar from Queens, New York, who completed his ʿĀlimiyyah studies at Darul Uloom New York and graduated with a Master's in Islamic Sciences from Jamia Binoria. He teaches Fiqh at Ṭaḥāwiyyah Institute.",
  },
  {
    slug: "mawlana-ibraheem",
    name: "Mawlānā Ibraheem",
    title: "Instructor — Naḥw",
    courses: ["ARB 101"],
    summary:
      "Mawlānā Ibraheem completed his Ḥifẓ at Darul Uloom New York and his ʿĀlimiyyah at Darul Quran wa Sunnah, studying under distinguished scholars including Mufti Ruhul Amin, Mufti Nouman, and Mawlana Hammad. He holds a degree in Cybersecurity from John Jay College and currently serves as a certified chaplain and Imam at Flushing Muslim Center.",
  },
  {
    slug: "mufti-umair",
    name: "Muftī Umair",
    title: "Instructor — Ṣarf",
    courses: [],
    summary:
      "Muftī Umair completed his Ḥifẓ, ʿĀlimiyyah, and Iftāʾ at Darul Uloom New York, studying under senior scholars including Mawlana Rafiq, Mawlana Abdurraheem, and Mawlana Azizurrahman, and specializing in Iftāʾ under Mufti Manzoor and Mufti Mahdi. He currently serves as a Ḥifẓ teacher at Jamia Quraniah Academy.",
  },
  {
    slug: "mawlana-fahim",
    name: "Mawlānā Fahim",
    title: "Instructor & Scholar in Residence",
    courses: [],
    summary:
      "Mawlānā Fahim completed the seven-year ʿĀlimiyyah program at Darul Qurʾān wa Sunnah and a postgraduate specialization in Fiqh and Iftāʾ, and currently serves as a chaplain at Queens College.",
  },
  {
    slug: "qari-nazrul",
    name: "Qāriʾ Nazrul",
    title: "Instructor — Qirāʾāt",
    courses: [],
    summary:
      "Qāriʾ Nazrul is a distinguished scholar and teacher of the Qurʾān who completed the ʿĀlimiyyah program, studied Qirāʾāt under Qāriʾ Ismāʿīl Essack (رحمه الله), and currently serves as Religious Director at Shelter Rock Islamic Center.",
  },
  {
    slug: "mawlana-rohan",
    name: "Mawlānā Rohan",
    title: "Instructor — ʿAqīdah & Tajwīd",
    courses: ["AQD 101", "TAJ 101"],
    summary:
      "Mawlānā Rohan is a graduate of Jami'ah Nu'maniyyah in South Africa, where he studied under the renowned Mawlānā Fadlur Rahman Azmi, and also studied the sciences of Qirāʾāt under Qāriʾ Abdullah Motara. He currently serves as Imām and Resident Scholar at Shelter Rock Islamic Center and is a co-founder of Ṭaḥāwiyyah Institute.",
  },
];

function Initials({ name }: { name: string }) {
  return (
    <>
      {name
        .split(" ")
        .filter((n) => n !== "—" && n !== "TBD")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")}
    </>
  );
}

export default function TeachersPage() {
  return (
    <>
      <PageHeader
        title="Faculty"
        description="Our instructors are scholars with years of study and teaching experience"
      />
      <Container className="py-12 md:py-16">
        {/* Teachers Grid */}
        <div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {teachers.map((teacher, index) => (
            <div
              key={teacher.slug}>
              <Link
                href={`/teachers/${teacher.slug}`}
                className="group block h-full rounded-xl"
              >
                <Card className="h-full transition-colors group-hover:border-gold/50">
                  {/* Accent bar */}

                  <CardContent className="space-y-4">
                    {/* Avatar + Name */}
                    <div className="flex items-center gap-4">
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-border bg-surface2 font-display text-xl font-medium text-gold">
                        <Initials name={teacher.name} />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-lg font-medium leading-snug text-text">
                          {teacher.name}
                        </h3>
                      </div>
                    </div>

                    {/* Summary */}
                    <p className="line-clamp-3 text-sm leading-6 text-secondary">
                      {teacher.summary}
                    </p>

                    <span className="inline-block text-sm font-medium text-gold underline-offset-4 group-hover:underline">
                      Read biography
                    </span>
                  </CardContent>
                </Card>
              </Link>
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}
