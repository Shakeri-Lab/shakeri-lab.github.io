import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowUpRight, Book, Building2, Github, GraduationCap, Mail, MapPin, Moon, Sun } from "lucide-react";

interface HeaderCardProps {
  theme: string;
  onToggleTheme: () => void;
}

export function HeaderCard({ theme, onToggleTheme }: HeaderCardProps) {
  const iconClassName =
    "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-[var(--muted)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--link)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-elevated)]";
  const courseLinkClassName =
    "group mb-5 grid min-h-11 w-full max-w-xs grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1 rounded-2xl border border-[var(--link)] bg-[var(--surface)] px-3 py-3 text-left text-sm font-semibold text-[var(--link)] transition-colors hover:bg-[var(--link)] hover:text-[var(--surface-elevated)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-elevated)]";

  return (
    <Card className="bg-[var(--surface-elevated)]">
      <CardContent className="pt-5 sm:pt-6">
        <div className="flex flex-col items-center">
          <h1 className="mb-4 text-2xl font-bold tracking-tight">Shakeri Lab</h1>

          <div className="mb-4 w-[96px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-1.5">
            <Image
              src="/logo-square.jpeg"
              alt="Shakeri Lab Logo"
              width={88}
              height={88}
              className="h-[88px] w-[88px] rounded-xl object-cover"
              priority
            />
          </div>

          <p className="mb-6 max-w-md text-center text-sm text-[var(--muted)]">
            <strong>Principled Mathematics. Rigorous AI. Clinical Reality.</strong> Bridging dynamical systems theory and the artificial pancreas to treat and cure diabetes.
          </p>

          <Link
            href="https://shakeri-lab.github.io/dl-course-site/"
            className={courseLinkClassName}
            target="_blank"
            rel="noopener noreferrer"
            title="Deep Learning Course Website"
          >
            <Book className="row-span-2 h-4 w-4" aria-hidden="true" />
            <span className="col-start-2 min-w-0 break-normal">Deep Learning Course</span>
            <span className="col-start-2 row-start-2 justify-self-start whitespace-nowrap rounded-full bg-[var(--link)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--surface-elevated)] group-hover:bg-[var(--surface-elevated)] group-hover:text-[var(--link)]">
              Featured
            </span>
            <ArrowUpRight className="col-start-3 row-span-2 row-start-1 h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <div className="flex w-full flex-wrap items-center justify-center gap-1 pt-1 sm:gap-2">
            <Link
              href="mailto:hs9hd@virginia.edu"
              className={iconClassName}
              title="hs9hd at virginia dot edu"
            >
              <Mail className="h-5 w-5" />
              <span className="sr-only">Email</span>
            </Link>
            <Link
              href="https://www.google.com/maps/place/560+Ray+C.+Hunt+Dr,+Charlottesville,+VA+22903"
              className={iconClassName}
              target="_blank"
              rel="noopener noreferrer"
              title="560 Ray C. Hunt Dr, Charlottesville, VA 22903"
            >
              <MapPin className="h-5 w-5" />
              <span className="sr-only">Location</span>
            </Link>
            <Link
              href="https://scholar.google.com/citations?user=zFIIhGMAAAAJ&hl=en&oi=ao"
              className={iconClassName}
              target="_blank"
              rel="noopener noreferrer"
              title="Google Scholar Profile"
            >
              <GraduationCap className="h-5 w-5" />
              <span className="sr-only">Google Scholar</span>
            </Link>
            <Link
              href="https://github.com/Shakeri-Lab"
              className={iconClassName}
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub Organization"
            >
              <Github className="h-5 w-5" />
              <span className="sr-only">GitHub</span>
            </Link>
            <Link
              href="https://med.virginia.edu/diabetes-technology/leadership/data-science-lab/"
              className={iconClassName}
              target="_blank"
              rel="noopener noreferrer"
              title="UVA Center for Diabetes Technology — Data Science Lab"
            >
              <Building2 className="h-5 w-5" />
              <span className="sr-only">UVA Center for Diabetes Technology</span>
            </Link>
            <button
              onClick={onToggleTheme}
              className={`${iconClassName} hover:bg-[var(--surface)]`}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ?
                <Sun className="h-5 w-5 text-amber-400" /> :
                <Moon className="h-5 w-5 text-[var(--muted)]" />
              }
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
