import Link from "next/link";
import { Calendar, Mail, MapPin } from "lucide-react";
import { landing, profile, work } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";
import CardGrid from "@/components/CardGrid";
import RichText from "@/components/RichText";
import { GithubIcon, LinkedinIcon, OrcidIcon, XIcon } from "@/components/Icons";

export const metadata = pageMetadata({ path: "/", description: profile.description });

const socialLink = "inline-flex transition-colors hover:text-[var(--foreground)]";
const moreLink = "underline underline-offset-2 transition-colors hover:text-[var(--foreground)]";

export default function Home() {
  const { socials } = profile;
  return (
    <main className="mx-auto w-full max-w-5xl px-5 py-12 sm:px-8 sm:py-16 md:px-10 md:py-24">
      <div className="flex flex-col-reverse gap-8 sm:gap-10 md:flex-row md:items-start md:justify-between md:gap-12">
        <div className="w-full min-w-0 md:max-w-xl">
          <h1 className="text-2xl leading-[1.1] font-normal tracking-tight sm:text-3xl md:text-4xl">
            {profile.name}
          </h1>

          <ul className="mt-5 grid max-w-md list-disc gap-1.5 pl-5 text-sm leading-snug marker:text-[var(--muted)] sm:mt-6 sm:text-base">
            {landing.bullets.map((item) => (
              <li key={item}>
                <RichText linkClassName="underline decoration-[color:var(--link)] decoration-[1.5px] underline-offset-[3px] transition-[text-decoration-thickness] hover:decoration-[2.5px]">
                  {item}
                </RichText>
              </li>
            ))}
          </ul>

          <p className="mt-5 max-w-md text-sm leading-normal text-pretty text-[var(--muted)] sm:text-base">
            {landing.about}
          </p>

          <nav
            aria-label="Links"
            className="mt-6 flex flex-wrap items-center gap-3.5 text-[var(--muted)] sm:mt-7"
          >
            <a href={socials.twitter} target="_blank" rel="noopener" aria-label="X" className={socialLink}>
              <XIcon />
            </a>
            <a href={socials.github} target="_blank" rel="noopener" aria-label="GitHub" className={socialLink}>
              <GithubIcon />
            </a>
            <a href={socials.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn" className={socialLink}>
              <LinkedinIcon />
            </a>
            <a
              href={`mailto:${socials.email}`}
              aria-label={`Email: ${socials.email}`}
              title={socials.email}
              className={socialLink}
            >
              <Mail size={18} />
            </a>
            <a
              href={socials.calendar}
              target="_blank"
              rel="noopener"
              aria-label="Book a 15-minute call"
              className={socialLink}
            >
              <Calendar size={18} />
            </a>
            <a href={socials.orcid} target="_blank" rel="noopener" aria-label="ORCID" className={socialLink}>
              <OrcidIcon />
            </a>
            <span className="inline-flex items-center gap-1 text-sm">
              <MapPin size={15} />
              {profile.location}
            </span>
          </nav>
        </div>

        <div className="relative h-52 w-48 shrink-0 self-center overflow-hidden rounded-2xl bg-[var(--card)] ring-1 ring-[var(--border)] sm:h-64 sm:w-64 md:self-auto">
          <img src="/photo.jpg" alt={profile.name} className="absolute inset-0 h-full w-full object-cover" />
        </div>
      </div>

      <section className="mt-10 sm:mt-12 md:mt-16">
        <h2 className="text-xl leading-[1.3] font-normal tracking-tight sm:text-2xl">Work</h2>
        <p className="mt-1.5 text-sm text-[var(--muted)]">
          <Link href="/essays" className={moreLink}>
            Essays
          </Link>
          {", "}
          <Link href="/projects" className={moreLink}>
            Projects
          </Link>
          {", "}
          <Link href="/reads" className={moreLink}>
            Reads
          </Link>
          {"."}
        </p>
        <CardGrid cards={work} className="mt-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" />
      </section>
    </main>
  );
}
