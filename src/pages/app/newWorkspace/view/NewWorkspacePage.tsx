/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { Check, FolderPlus } from "lucide-react";
import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { EmojiPickerTrigger } from "@/components/shared/emoji-picker";
import { Button } from "../../../../components/ui/button";
import { Input } from "../../../../components/ui/input";
import { Textarea } from "../../../../components/ui/textarea";

import { workspaceIconOptions } from "../../../../constants/workspace-icons";
import { useFindWorkspaceCandidatesQuery } from "../../../../hooks/users/queries/use-users.queries";
import { useAddWorkspaceMutation } from "../../../../hooks/workspaces/mutations/use-workspace.mutations";
import { useTheme } from "../../../../providers/theme.provider";

type CreateWorkspaceForm = {
  name: string;
  description: string;
  labelColor: string;
  iconKey: string;
  emoji: string;
  members: string[];
};

export const colorOptions = [
  "#4F46E5",
  "#1D4ED8",
  "#06B6D4",
  "#10B981",
  "#16A34A",
  "#84CC16",
  "#F59E0B",
  "#F97316",
  "#EF4444",
  "#E11D48",
  "#A855F7",
  "#7C3AED",
  "#0F766E",
  "#8B5CF6",
  "#C2410C",
  "#9F1239",
];

export const NewWorkspacePage = ({ onClose }) => {
  const { theme } = useTheme();

  const form = useForm<CreateWorkspaceForm>({
    defaultValues: {
      name: "",
      description: "",
      labelColor: "#3b82f6",
      iconKey: "Shield",
      emoji: "📚",
      members: [],
    },
  });

  const toggleMember = (id: string) => {
    const current = form.getValues("members");

    form.setValue(
      "members",
      current.includes(id) ? current.filter((x) => x !== id) : [...current, id],
    );
  };

  const { data: usersList } = useFindWorkspaceCandidatesQuery();

  useEffect(() => {
    if (usersList) {
      form.reset({
        ...form.getValues(),
        members: usersList.map((user) => user.id),
      });
    }
  }, [usersList]);

  const { mutate } = useAddWorkspaceMutation();

  const onSubmit = (data: CreateWorkspaceForm) => {
    mutate(data, {
      onSuccess: () => {
        onClose();
        toast.success("Utworzono workspace");
      },
    });
  };

  const name = form.watch("name");

  const canCreate = useMemo(() => name.trim().length > 2, [name]);

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="min-h-screen bg-background"
    >
      <div className="mx-auto w-full">
        {/* HEADER */}
        <header className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8.5 shrink-0 items-center justify-center rounded-lg border border-primary/10 bg-primary/5 text-primary">
                <FolderPlus
                  aria-hidden="true"
                  className="size-4"
                  strokeWidth={1.7}
                />
              </div>

              <h1 className="text-xl font-semibold tracking-tight text-foreground">
                Nowa kolekcja
              </h1>
            </div>

            <p className="max-w-xl text-[13px] leading-5 text-muted-foreground">
              Utwórz kolekcję i określ, kto będzie miał do niej dostęp.
            </p>
          </div>
        </header>

        {/* BASIC */}
        <Section title="Podstawowe informacje">
          <Card>
            <Row
              title="Nazwa kolekcji"
              description="Unikalna nazwa używana w systemie"
              right={
                <Input
                  {...form.register("name")}
                  placeholder="Np. Pisma"
                  className="w-[330px]"
                />
              }
            />

            <Divider />

            <Row
              title="Kolor etykiety"
              description="Wybierz kolor"
              right={
                <div className="grid w-[330px] grid-cols-8 gap-2">
                  {colorOptions.map((c) => {
                    const active = form.watch("labelColor") === c;

                    return (
                      <button
                        key={c}
                        type="button"
                        onClick={() => form.setValue("labelColor", c)}
                        className={`
                          flex h-7.5 w-7.5 items-center justify-center rounded-md
                          border transition
                          ${
                            active
                              ? "scale-105 border-primary ring-2 ring-primary"
                              : "hover:scale-105"
                          }
                        `}
                        style={{ backgroundColor: c }}
                      >
                        {active && (
                          <Check size={12} className="text-white drop-shadow" />
                        )}
                      </button>
                    );
                  })}
                </div>
              }
            />

            <Divider />

            {/* EMOJI */}
            <Row
              title="Emoji"
              description="Wybierz emoji reprezentujące kolekcję"
              right={
                <div className="flex w-[330px] justify-end">
                  <EmojiPickerTrigger
                    theme={theme === "light" ? "light" : "dark"}
                    value={form.watch("emoji")}
                    onChange={(emoji) =>
                      form.setValue("emoji", emoji, {
                        shouldDirty: true,
                        shouldValidate: true,
                      })
                    }
                  />
                </div>
              }
            />

            <Divider />

            {/* ICON */}
            <Row
              title="Ikona"
              description="Wybierz ikonę"
              right={
                <div className="grid w-[330px] grid-cols-8 gap-2">
                  {workspaceIconOptions.map(({ name, icon: Icon }) => {
                    const active = form.watch("iconKey") === name;

                    return (
                      <button
                        type="button"
                        key={name}
                        onClick={() => form.setValue("iconKey", name)}
                        className={`
                          flex h-9 w-9 items-center justify-center rounded-md
                          border transition
                          ${
                            active
                              ? "border-primary bg-primary/10 text-primary"
                              : "hover:bg-muted"
                          }
                        `}
                      >
                        <Icon size={18} />
                      </button>
                    );
                  })}
                </div>
              }
            />

            <Divider />

            {/* DESCRIPTION */}
            <div className="flex px-6 py-4">
              <div className="w-[70%] pr-6">
                <p className="text-sm font-medium">Opis</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Dodaj krótki opis (opcjonalne)
                </p>
              </div>

              <div className="flex w-[33%] justify-end">
                <Textarea
                  {...form.register("description")}
                  placeholder="Krótki opis..."
                  className="min-h-28 w-full resize-none"
                />
              </div>
            </div>
          </Card>
        </Section>

        {/* MEMBERS */}
        <Section title="Członkowie kolekcji">
          <Card>
            <div className="border-b bg-muted/30 px-6 py-4">
              <p className="text-sm font-medium">Dodaj użytkowników</p>

              <p className="mt-1 text-xs text-muted-foreground">
                Wybierz osoby, które będą miały dostęp do kolekcji
              </p>
            </div>

            {usersList?.map((user) => (
              <div
                key={user.id}
                className="flex items-center justify-between border-b px-6 py-4 last:border-none"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
                    {user.name[0].toUpperCase()}
                  </div>

                  <div>
                    <p className="text-sm font-medium">
                      {user.name} {user.surname}
                    </p>

                    <p className="text-xs text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleMember(user.id)}
                  className={`
                    flex h-7 w-7 items-center justify-center rounded-md
                    border transition
                    ${
                      form.watch("members").includes(user.id)
                        ? "border-primary bg-primary/10 text-primary"
                        : "hover:bg-muted"
                    }
                  `}
                >
                  {form.watch("members").includes(user.id) && (
                    <Check size={14} />
                  )}
                </button>
              </div>
            ))}
          </Card>
        </Section>

        {/* ACTIONS */}
        <div className="mt-10 flex justify-end gap-3">
          <Button type="button" variant="secondary" onClick={onClose}>
            Anuluj
          </Button>

          <Button type="submit" disabled={!canCreate}>
            Utwórz rolę
          </Button>
        </div>
      </div>
    </form>
  );
};

/* ================= UI ================= */

const Section = ({ title, children }) => (
  <div className="mb-10">
    <h2 className="mb-3 text-xs uppercase tracking-wide text-muted-foreground">
      {title}
    </h2>
    {children}
  </div>
);

const Card = ({ children }) => (
  <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
    {children}
  </div>
);

const Row = ({ title, description, right }) => (
  <div className="flex items-center px-6 py-4">
    <div className="w-[60%] pr-6">
      <p className="text-sm font-medium">{title}</p>
      <p className="mt-1 text-xs text-muted-foreground">{description}</p>
    </div>

    <div className="flex w-[40%] justify-end">{right}</div>
  </div>
);

const Divider = () => <div className="mx-6 h-px bg-border" />;
