import { format } from "date-fns";
import { pl } from "date-fns/locale";
import { LockKeyhole, SettingsIcon, Tags } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { ModeToggle } from "../../../../components/theme/ModeToggle";
import { getUserLabelColor } from "../../../../constants/user-label-colors";
import { useFindMyLabelsQuery } from "../../../../hooks/user-labels/queries/use-user-labels.queries";
import { SettingsCard } from "../components/SettingsCard";
import SettingsModalsSection from "../components/SettingsModalsSection";
import { SettingsRow } from "../components/SettingsRow";
import { SettingsSection } from "../components/SettingsSection";
import { useSettingsModal } from "../hooks/useSettingsModal";

import { Button } from "@/components/ui/button";

interface SettingsPageProps {
  onManageLabels?: () => void;
}

export const SettingsPage = ({ onManageLabels }: SettingsPageProps) => {
  const { data: labels = [], isLoading, isError } = useFindMyLabelsQuery();

  const settingsModal = useSettingsModal();
  const navigate = useNavigate();

  const user = {
    name: "Jan Kowalski",
    email: "jan@example.com",
    role: "Admin",
    avatar: "https://i.pravatar.cc/100",
    createdAt: new Date("2026-05-12"),
  };

  const handleManageLabels = () => {
    onManageLabels?.();
    navigate("/settings/my-labels");
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-[900px]">
        {/* HEADER */}
        <h1 className="mb-7 flex items-center gap-2 text-2xl font-semibold">
          <SettingsIcon
            size={24}
            className="text-muted-foreground"
            aria-hidden
          />
          <span>Ustawienia</span>
        </h1>

        {/* TABS */}
        <div className="mb-8 border-b">
          <nav className="-mb-px flex gap-7" aria-label="Sekcje ustawień">
            <SettingsTabLink
              active
              onClick={() => navigate("/settings")}
              icon={<LockKeyhole className="size-4" />}
            >
              Konto
            </SettingsTabLink>

            <SettingsTabLink
              onClick={() => navigate("/settings/my-labels")}
              icon={<Tags className="size-4" />}
            >
              Etykiety
            </SettingsTabLink>
          </nav>
        </div>

        {/* ACCOUNT */}
        <SettingsSection title="Konto">
          <SettingsCard>
            <div className="flex items-center gap-4 px-6 py-6">
              <img
                src={user.avatar}
                alt=""
                className="h-12 w-12 rounded-full"
              />

              <div>
                <p className="text-sm font-medium">{user.name}</p>
                <p className="text-xs text-muted-foreground">{user.email}</p>
              </div>
            </div>

            <SettingsDivider />

            <SettingsRow
              title="Rola"
              description="Twoja rola w systemie"
              right={<SettingsBadge label={user.role} />}
            />

            <SettingsDivider />

            <SettingsRow
              title="Data utworzenia konta"
              description="Kiedy konto zostało założone"
              right={
                <span className="text-xs text-muted-foreground">
                  {format(user.createdAt, "d MMMM yyyy", {
                    locale: pl,
                  })}
                </span>
              }
            />

            <SettingsDivider />

            <SettingsRow
              title="Hasło"
              description="Zaktualizuj hasło do swojego konta"
              right={
                <Button
                  variant="outline"
                  size="sm"
                  onClick={settingsModal.openChangePassword}
                  className="rounded-lg"
                >
                  <LockKeyhole className="mr-2 size-4" />
                  Zmień hasło
                </Button>
              }
            />
          </SettingsCard>
        </SettingsSection>

        {/* PREFERENCES */}
        <SettingsSection title="Preferencje">
          <SettingsCard>
            <SettingsRow
              title="Efekty dźwiękowe"
              description="Włącz lub wyłącz dźwięki w aplikacji"
              right={<SettingToggle />}
            />
          </SettingsCard>
        </SettingsSection>

        {/* LABELS */}
        <section className="mb-8 space-y-3">
          <div className="space-y-1">
            <h2 className="text-base font-semibold tracking-tight">Etykiety</h2>

            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Etykiety pomagają kategoryzować artykuły i szybciej odnajdywać
              powiązane treści. Możesz wykorzystywać je w wielu artykułach.
            </p>
          </div>

          <SettingsCard>
            <div className="space-y-4 px-6 py-5">
              {isLoading ? (
                <p className="text-sm text-muted-foreground">
                  Ładowanie etykiet...
                </p>
              ) : isError ? (
                <p className="text-sm text-destructive">
                  Nie udało się pobrać etykiet.
                </p>
              ) : labels.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  Nie masz jeszcze żadnych etykiet.
                </p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {labels.map((label) => {
                    const selectedColor = getUserLabelColor(label.color);

                    return (
                      <span
                        key={label.id}
                        className={`
                          inline-flex items-center rounded-md
                          border px-2.5 py-1 text-xs font-medium
                          ${selectedColor.className}
                        `}
                      >
                        {label.name}
                      </span>
                    );
                  })}
                </div>
              )}

              <p className="text-xs text-muted-foreground">
                {labels.length}{" "}
                {labels.length === 1
                  ? "etykieta dostępna"
                  : labels.length >= 2 && labels.length <= 4
                    ? "etykiety dostępne"
                    : "etykiet dostępnych"}{" "}
                do oznaczania artykułów.
              </p>

              <Button
                variant="outline"
                size="sm"
                onClick={handleManageLabels}
                className="rounded-lg"
              >
                <Tags className="mr-2 size-4" />
                Zarządzaj etykietami
              </Button>
            </div>
          </SettingsCard>
        </section>

        {/* APPEARANCE */}
        <SettingsSection title="Wygląd">
          <SettingsCard>
            <SettingsRow
              title="Motyw aplikacji"
              description="Zmień tryb jasny / ciemny"
              right={<ModeToggle />}
            />
          </SettingsCard>
        </SettingsSection>
      </div>

      <SettingsModalsSection
        isOpen={settingsModal.isOpen}
        onClose={settingsModal.close}
        type={settingsModal.type}
      />
    </div>
  );
};

/* ================= UI ================= */

interface SettingsTabLinkProps {
  active?: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  children: React.ReactNode;
}

const SettingsTabLink = ({
  active = false,
  onClick,
  icon,
  children,
}: SettingsTabLinkProps) => (
  <button
    type="button"
    onClick={onClick}
    aria-current={active ? "page" : undefined}
    className={`
      relative flex items-center gap-2 pb-3 text-sm font-medium
      transition-colors
      ${
        active
          ? "text-foreground"
          : "text-muted-foreground hover:text-foreground"
      }
    `}
  >
    {icon}
    {children}

    {active && (
      <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-primary" />
    )}
  </button>
);

const SettingsDivider = () => <div className="mx-6 h-px bg-border" />;

const SettingToggle = () => (
  <button className="relative h-6 w-10 rounded-full bg-primary">
    <span className="absolute left-1 top-1 size-4 rounded-full bg-white transition" />
  </button>
);

const SettingsBadge = ({ label }: { label: string }) => (
  <span className="rounded-md border bg-muted px-2 py-1 text-xs">{label}</span>
);
