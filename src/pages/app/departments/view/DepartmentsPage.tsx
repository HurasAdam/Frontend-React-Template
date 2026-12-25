import {
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  FileSpreadsheet,
  FileText,
  Headset,
  Link as LinkIcon,
  Plus,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

type DepartmentResourceType = "EXCEL" | "PDF" | "LINK";

interface DepartmentResource {
  name: string;
  description: string;
  type: DepartmentResourceType;
  href: string;
}

interface Department {
  name: string;
  description: string;
  icon: LucideIcon;
  resources: DepartmentResource[];
}

interface DepartmentsPageProps {
  onAddDepartment?: () => void;
}

const resourceTypeConfig: Record<
  DepartmentResourceType,
  {
    icon: LucideIcon;
    className: string;
  }
> = {
  EXCEL: {
    icon: FileSpreadsheet,
    className: "text-emerald-600",
  },
  PDF: {
    icon: FileText,
    className: "text-rose-600",
  },
  LINK: {
    icon: LinkIcon,
    className: "text-primary",
  },
};

const departments: Department[] = [
  {
    name: "Pomoc techniczna",
    description: "Wsparcie techniczne i obsługa zgłoszeń użytkowników.",
    icon: Headset,
    resources: [
      {
        name: "Numery wewnętrzne",
        description: "Lista pracowników i numery telefonów.",
        type: "EXCEL",
        href: "/resources/pomoc-techniczna/numery-wewnetrzne.xlsx",
      },
      {
        name: "Komunikaty na centralę",
        description: "Treści komunikatów i zapowiedzi telefonicznych.",
        type: "EXCEL",
        href: "/resources/pomoc-techniczna/komunikaty-centrala.xlsx",
      },
      {
        name: "Kalendarz urlopów",
        description: "Planowane nieobecności zespołu.",
        type: "EXCEL",
        href: "/resources/pomoc-techniczna/kalendarz-urlopow.xlsx",
      },
      {
        name: "Grafik dyżurów",
        description: "Harmonogram dyżurów pracowników.",
        type: "EXCEL",
        href: "/resources/pomoc-techniczna/grafik-dyzurow.xlsx",
      },
    ],
  },
  {
    name: "Umawianie spotkań",
    description: "Kontakt z klientami i organizacja spotkań.",
    icon: CalendarDays,
    resources: [
      {
        name: "Numery wewnętrzne",
        description: "Lista pracowników i numery telefonów.",
        type: "EXCEL",
        href: "/resources/umawianie-spotkan/numery-wewnetrzne.xlsx",
      },
    ],
  },
  {
    name: "Administracja",
    description: "Sprawy administracyjne i obsługa wewnętrzna.",
    icon: Building2,
    resources: [
      {
        name: "Numery wewnętrzne",
        description: "Lista pracowników i numery telefonów.",
        type: "EXCEL",
        href: "/resources/administracja/numery-wewnetrzne.xlsx",
      },
      {
        name: "Procedury administracyjne",
        description: "Dokumenty i informacje organizacyjne.",
        type: "PDF",
        href: "/resources/administracja/procedury.pdf",
      },
    ],
  },
  {
    name: "Sprzedaż",
    description: "Kontakt z zespołem sprzedaży i obsługa handlowa.",
    icon: BriefcaseBusiness,
    resources: [
      {
        name: "Numery wewnętrzne",
        description: "Lista pracowników i numery telefonów.",
        type: "EXCEL",
        href: "/resources/sprzedaz/numery-wewnetrzne.xlsx",
      },
      {
        name: "Podział klientów",
        description: "Przypisanie klientów do opiekunów.",
        type: "EXCEL",
        href: "/resources/sprzedaz/podzial-klientow.xlsx",
      },
    ],
  },
];

const getResourceCountLabel = (count: number) => {
  if (count === 1) return "zasób";
  if (count >= 2 && count <= 4) return "zasoby";
  return "zasobów";
};

export function DepartmentsPage({ onAddDepartment }: DepartmentsPageProps) {
  return (
    <main className="w-full">
      <header className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <div className="flex size-8.5 shrink-0 items-center justify-center rounded-lg border border-primary/10 bg-primary/5 text-primary">
              <Building2
                aria-hidden="true"
                className="size-4"
                strokeWidth={1.7}
              />
            </div>

            <h1 className="text-xl font-semibold tracking-tight text-foreground">
              Działy firmy
            </h1>
          </div>

          <p className="max-w-xl text-[13px] leading-5 text-muted-foreground">
            Znajdź odpowiedni dział i przejdź do jego materiałów oraz informacji
            kontaktowych.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Button
            type="button"
            onClick={onAddDepartment}
            className="h-9 gap-2 rounded-lg px-3.5 text-[13px] font-medium"
          >
            <Plus className="size-4" strokeWidth={1.8} />
            Dodaj dział
          </Button>
        </div>
      </header>

      <section aria-label="Lista działów">
        <div className="mb-4">
          <h2 className="text-sm font-semibold text-foreground">
            Dostępne działy
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {departments.map((department) => {
            const DepartmentIcon = department.icon;

            return (
              <article
                key={department.name}
                className="flex min-w-0 flex-col rounded-2xl border border-border/70 bg-card p-5"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex size-10 items-center justify-center rounded-xl border border-primary/10 bg-primary/5 text-primary">
                    <DepartmentIcon className="size-[18px]" strokeWidth={1.7} />
                  </div>

                  <span className="rounded-full border border-border/70 bg-muted/30 px-2.5 py-1 text-[11px] font-medium tabular-nums text-muted-foreground">
                    {department.resources.length}{" "}
                    {getResourceCountLabel(department.resources.length)}
                  </span>
                </div>

                <div className="mb-5">
                  <h3 className="text-[15px] font-semibold tracking-tight text-foreground">
                    {department.name}
                  </h3>

                  <p className="mt-1.5 text-[13px] leading-5 text-muted-foreground">
                    {department.description}
                  </p>
                </div>

                <div className="mt-auto space-y-1">
                  {department.resources.map((resource) => {
                    const config = resourceTypeConfig[resource.type];
                    const ResourceIcon = config.icon;

                    return (
                      <a
                        key={resource.name}
                        href={resource.href}
                        target={resource.type === "LINK" ? "_blank" : undefined}
                        rel={
                          resource.type === "LINK"
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="group/resource flex min-w-0 items-center gap-3 rounded-xl px-2.5 py-2.5 transition-colors hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <div
                          className={`flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted/60 ${config.className}`}
                        >
                          <ResourceIcon className="size-4" strokeWidth={1.8} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-medium leading-4 text-foreground">
                            {resource.name}
                          </p>

                          <p className="mt-0.5 truncate text-[11px] leading-4 text-muted-foreground">
                            {resource.description}
                          </p>
                        </div>

                        <ArrowUpRight
                          className="size-3.5 shrink-0 text-muted-foreground opacity-0 transition-all group-hover/resource:text-foreground group-hover/resource:opacity-100"
                          strokeWidth={1.8}
                        />
                      </a>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}

export default DepartmentsPage;
