import {
  Calendar,
  Check,
  ChevronDown,
  Copy,
  FileText,
  FolderOpen,
  Hash,
  MoreHorizontal,
  Pencil,
  Plus,
  Rocket,
  Sparkles,
  Tag,
  Trash2,
  User,
} from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../../../../../components/ui/dropdown-menu";

import ArticleModalsSection from "../components/ArticleModalsSection";
import ResponseVariantModalsSection from "../components/ResponseVariantModalsSection";

import { useWorkspaceArticleModal } from "../hooks/useArticleModal";
import { useResponseVariantModal } from "../hooks/useResponseVariantModal";

type ArticleLabel = "popular";

type MockLabel = {
  id: string;
  name: string;
  color: string;
  dotColor: string;
};

type Article = {
  id: string;
  title: string;
  label: ArticleLabel | null;
  createdAt: string;
  createdBy: {
    id: string;
    name: string;
    surname: string;
  };
  folder: {
    id: string;
    name: string;
  };
  workspace: {
    id: string;
    name: string;
    labelColor: string;
  };
  variants: {
    id: string;
    variantName: string;
    variantContent: string;
    order: number;
  }[];
};

type WorkspaceArticlePageProps = {
  article: Article | undefined;
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
};

const NEW_ARTICLE_DAYS = 3;

const MOCK_LABELS: MockLabel[] = [
  {
    id: "important",
    name: "Ważne",
    color: "text-amber-700 dark:text-amber-400",
    dotColor: "bg-amber-500",
  },
  {
    id: "instruction",
    name: "Instrukcja",
    color: "text-blue-700 dark:text-blue-400",
    dotColor: "bg-blue-500",
  },
  {
    id: "procedure",
    name: "Procedura",
    color: "text-emerald-700 dark:text-emerald-400",
    dotColor: "bg-emerald-500",
  },
  {
    id: "verification",
    name: "Do sprawdzenia",
    color: "text-violet-700 dark:text-violet-400",
    dotColor: "bg-violet-500",
  },
];

const articleLabelConfig: Record<
  ArticleLabel,
  {
    label: string;
    icon: ComponentType<{ className?: string }>;
    color: string;
  }
> = {
  popular: {
    label: "Ważne",
    icon: Rocket,
    color: "text-amber-600 dark:text-amber-400",
  },
};

const newArticleConfig = {
  label: "Nowy wpis",
  icon: Sparkles,
  color: "text-blue-600 dark:text-blue-400",
};

const dateFormatter = new Intl.DateTimeFormat("pl-PL", {
  day: "2-digit",
  month: "long",
  year: "numeric",
  timeZone: "Europe/Warsaw",
});

const timeFormatter = new Intl.DateTimeFormat("pl-PL", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/Warsaw",
});

function formatDate(iso: string) {
  const date = new Date(iso);
  return `${dateFormatter.format(date)}, ${timeFormatter.format(date)}`;
}

function isNewArticle(dateString: string) {
  const createdAt = new Date(dateString).getTime();
  const diffDays = (Date.now() - createdAt) / (1000 * 60 * 60 * 24);

  return diffDays >= 0 && diffDays <= NEW_ARTICLE_DAYS;
}

function getArticleLabel(article: Article) {
  if (isNewArticle(article.createdAt)) {
    return newArticleConfig;
  }

  if (article.label) {
    return articleLabelConfig[article.label];
  }

  return null;
}

function ContentBody({ content }: { content: string }) {
  const paragraphs = content.split(/\n{2,}/);

  return (
    <div className="rounded-xl bg-background px-5 pt-4 pb-4.5 text-sm leading-7 text-foreground/90 sm:px-6">
      <div className="max-w-[100ch] space-y-4">
        {paragraphs.map((paragraph, i) => (
          <p key={i} className="whitespace-pre-wrap break-words">
            {paragraph.split(/(https?:\/\/\S+)/g).map((chunk, j) =>
              /^https?:\/\//.test(chunk) ? (
                <a
                  key={j}
                  href={chunk}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="break-all font-medium text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary"
                >
                  {chunk}
                </a>
              ) : (
                <span key={j}>{chunk}</span>
              ),
            )}
          </p>
        ))}
      </div>
    </div>
  );
}

function MetaItem({
  icon: Icon,
  label,
  children,
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />

      <div className="min-w-0 flex-1">
        <dt className="text-xs text-muted-foreground">{label}</dt>
        <dd className="mt-1 break-words text-sm font-medium text-foreground">
          {children}
        </dd>
      </div>
    </div>
  );
}

function ArticleSkeleton() {
  return (
    <div className="w-full space-y-6">
      <section className="space-y-4">
        <div className="h-4 w-36 animate-pulse rounded bg-muted" />
        <div className="h-9 w-2/3 animate-pulse rounded bg-muted" />
        <div className="h-4 w-1/3 animate-pulse rounded bg-muted" />
      </section>

      <div className="h-px bg-border" />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <section className="space-y-4">
          <div className="h-6 w-40 animate-pulse rounded bg-muted" />
          <div className="h-64 animate-pulse rounded-xl border border-border bg-muted/40" />
        </section>

        <div className="space-y-4">
          <div className="h-6 w-28 animate-pulse rounded bg-muted" />
          <div className="h-36 animate-pulse rounded-xl border border-border bg-muted/40" />
          <div className="h-48 animate-pulse rounded-xl border border-border bg-muted/40" />
        </div>
      </div>
    </div>
  );
}

function ArticleError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="flex min-h-[360px] items-center justify-center">
      <div className="max-w-sm text-center">
        <h2 className="text-base font-semibold">
          Nie udało się wczytać artykułu
        </h2>
        <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
          Wystąpił błąd podczas pobierania danych. Spróbuj ponownie.
        </p>
        <Button onClick={onRetry} variant="outline" className="mt-5">
          Spróbuj ponownie
        </Button>
      </div>
    </div>
  );
}

export function WorkspaceArticlePage({
  article,
  isLoading,
  isError,
  refetch,
}: WorkspaceArticlePageProps) {
  const articleModal = useWorkspaceArticleModal();
  const responseVariantModal = useResponseVariantModal();

  const sortedVariants = useMemo(
    () => [...(article?.variants ?? [])].sort((a, b) => a.order - b.order),
    [article?.variants],
  );

  const [copiedVariantId, setCopiedVariantId] = useState<string | null>(null);
  const [selectedMockLabel, setSelectedMockLabel] = useState<string | null>(
    null,
  );

  if (isLoading) {
    return <ArticleSkeleton />;
  }

  if (isError || !article) {
    return <ArticleError onRetry={refetch} />;
  }

  const articleLabel = getArticleLabel(article);
  const LabelIcon = articleLabel?.icon;

  const selectedLabel =
    MOCK_LABELS.find((label) => label.id === selectedMockLabel) ?? null;

  const authorInitials = `${article.createdBy.name.charAt(0)}${article.createdBy.surname.charAt(0)}`;

  const handleCopy = async (variant: Article["variants"][number]) => {
    try {
      await navigator.clipboard.writeText(variant.variantContent);
      setCopiedVariantId(variant.id);
      toast.success("Treść została skopiowana do schowka");

      window.setTimeout(() => {
        setCopiedVariantId((current) =>
          current === variant.id ? null : current,
        );
      }, 2000);
    } catch {
      toast.error("Nie udało się skopiować treści.");
    }
  };

  const handleEditArticle = () => {
    articleModal.openEdit({
      id: article.id,
      title: article.title,
      folderId: article.folder.id,
    });
  };

  const handleAddVariant = () => {
    responseVariantModal.openAdd();
  };

  return (
    <div className="w-full space-y-6 py-6 sm:py-7 lg:py-7 px-4">
      {/* Nagłówek artykułu */}
      <section className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1 space-y-4">
            <div className="space-y-4">
              <h1 className="max-w-4xl text-xl font-semibold leading-tight tracking-tight text-foreground sm:text-xl">
                {article.title}
              </h1>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
                <span className="hidden size-1 rounded-full bg-border sm:block" />
                <div className="flex min-w-0 items-center gap-2 text-sm text-muted-foreground">
                  <FolderOpen className="size-4 shrink-0" />
                  <span className="truncate">{article.folder.name}</span>
                </div>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="size-3.5" />
                  {dateFormatter.format(new Date(article.createdAt))}
                </span>

                {articleLabel && LabelIcon && (
                  <>
                    <span className="hidden size-1 rounded-full bg-border sm:block" />
                    <span
                      className={`inline-flex items-center gap-1.5 font-medium ${articleLabel.color}`}
                    >
                      <LabelIcon className="size-3.5" />
                      {articleLabel.label}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Menu edycji i usuwania artykułu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="size-9 shrink-0 rounded-lg border-border/70 bg-card"
                aria-label="Opcje artykułu"
              >
                <MoreHorizontal className="size-4" />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem onClick={handleEditArticle}>
                <Pencil className="mr-2 size-4" />
                Edytuj artykuł
              </DropdownMenuItem>

              <DropdownMenuSeparator />

              <DropdownMenuItem
                disabled
                className="text-destructive focus:text-destructive"
              >
                <Trash2 className="mr-2 size-4" />
                Usuń artykuł
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </section>

      <div className="border-t border-border/70" />

      {/* Główna zawartość */}
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_350px]">
        {/* Wersje odpowiedzi */}
        <section className="min-w-0 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <h2 className="text-base font-semibold tracking-tight">
                Wersje odpowiedzi
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Gotowe treści do wykorzystania w komunikacji.
              </p>
            </div>

            <Button
              size="sm"
              className="h-9 shrink-0 gap-2 rounded-lg"
              onClick={handleAddVariant}
            >
              <Plus className="size-4" />
              Dodaj wersję
            </Button>
          </div>

          {sortedVariants.length > 0 ? (
            <div className="space-y-3">
              {sortedVariants.map((variant, index) => {
                const isCopied = copiedVariantId === variant.id;
                const wordCount = variant.variantContent.trim()
                  ? variant.variantContent.trim().split(/\s+/).length
                  : 0;

                return (
                  <article
                    key={variant.id}
                    className="overflow-hidden rounded-xl border border-border/70 bg-card"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 px-5 py-3 sm:px-6">
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-muted/70 text-xs font-semibold tabular-nums text-muted-foreground">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <div className="min-w-0">
                          <h3 className="truncate text-sm font-semibold">
                            {variant.variantName}
                          </h3>
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            {wordCount} słów
                            <span className="mx-1.5 text-border">·</span>
                            {variant.variantContent.length} znaków
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 gap-2 px-2.5"
                          onClick={() => handleCopy(variant)}
                        >
                          {isCopied ? (
                            <Check className="size-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="size-3.5" />
                          )}
                          <span>{isCopied ? "Skopiowano" : "Kopiuj"}</span>
                        </Button>

                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="size-8"
                              aria-label={`Opcje wersji ${variant.variantName}`}
                            >
                              <MoreHorizontal className="size-4" />
                            </Button>
                          </DropdownMenuTrigger>

                          <DropdownMenuContent align="end" className="w-44">
                            <DropdownMenuItem
                              onClick={() =>
                                responseVariantModal.openEdit(variant)
                              }
                            >
                              <Pencil className="mr-2 size-4" />
                              Edytuj wersję
                            </DropdownMenuItem>

                            <DropdownMenuSeparator />

                            <DropdownMenuItem
                              onClick={() =>
                                responseVariantModal.openDelete(variant)
                              }
                              className="text-destructive focus:text-destructive"
                            >
                              <Trash2 className="mr-2 size-4" />
                              Usuń wersję
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>

                    <div className="px-5  sm:px-6 ">
                      <ContentBody content={variant.variantContent} />
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-border px-6 py-10 text-center">
              <div className="mx-auto flex size-10 items-center justify-center rounded-xl bg-muted/60">
                <FileText className="size-5 text-muted-foreground" />
              </div>

              <p className="mt-3 text-sm font-medium">Brak wersji odpowiedzi</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Dodaj pierwszą wersję, aby artykuł zawierał gotową treść.
              </p>

              <Button size="sm" className="mt-4" onClick={handleAddVariant}>
                <Plus className="mr-2 size-4" />
                Dodaj wersję
              </Button>
            </div>
          )}
        </section>

        {/* Prawa kolumna */}
        <aside className="min-w-0 space-y-5 lg:sticky lg:top-6">
          <section className="space-y-2.5">
            <h2 className="text-base font-semibold tracking-tight">
              Działania
            </h2>

            {/* Wybór etykiety */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="h-10 w-full justify-between rounded-xl border-border/70 bg-card px-3.5"
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    {selectedLabel ? (
                      <>
                        <span
                          className={`size-2.5 shrink-0 rounded-full ${selectedLabel.dotColor}`}
                        />
                        <span
                          className={`truncate text-sm font-medium ${selectedLabel.color}`}
                        >
                          {selectedLabel.name}
                        </span>
                      </>
                    ) : (
                      <>
                        <Tag className="size-4 shrink-0 text-muted-foreground" />
                        <span className="text-sm font-medium text-muted-foreground">
                          Wybierz etykietę
                        </span>
                      </>
                    )}
                  </span>

                  <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="w-[280px]">
                <div className="px-2 py-1.5">
                  <p className="text-xs font-medium text-muted-foreground">
                    Etykieta artykułu
                  </p>
                </div>

                {MOCK_LABELS.map((label) => (
                  <DropdownMenuItem
                    key={label.id}
                    onClick={() => setSelectedMockLabel(label.id)}
                    className="flex items-center justify-between gap-3"
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className={`size-2.5 rounded-full ${label.dotColor}`}
                      />
                      <span>{label.name}</span>
                    </span>

                    {selectedMockLabel === label.id && (
                      <Check className="size-4 text-primary" />
                    )}
                  </DropdownMenuItem>
                ))}

                {selectedLabel && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() => setSelectedMockLabel(null)}
                      className="text-muted-foreground"
                    >
                      <Trash2 className="mr-2 size-4" />
                      Usuń etykietę
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base font-semibold tracking-tight">
              Informacje o artykule
            </h2>

            <div className="rounded-xl border border-border/70 bg-card p-4">
              <dl className="space-y-4">
                <MetaItem icon={FolderOpen} label="Obszar">
                  {article.folder.name}
                </MetaItem>

                <MetaItem icon={User} label="Autor">
                  <span className="flex items-center gap-2">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-[10px] font-semibold text-foreground">
                      {authorInitials}
                    </span>
                    <span>
                      {article.createdBy.name} {article.createdBy.surname}
                    </span>
                  </span>
                </MetaItem>

                <MetaItem icon={Calendar} label="Data utworzenia">
                  {formatDate(article.createdAt)}
                </MetaItem>

                <MetaItem icon={Copy} label="Liczba wersji">
                  {sortedVariants.length}
                </MetaItem>

                {articleLabel && LabelIcon && (
                  <MetaItem icon={LabelIcon} label="Oznaczenie">
                    <span className={articleLabel.color}>
                      {articleLabel.label}
                    </span>
                  </MetaItem>
                )}

                {selectedLabel && (
                  <MetaItem icon={Tag} label="Etykieta">
                    <span className={selectedLabel.color}>
                      {selectedLabel.name}
                    </span>
                  </MetaItem>
                )}

                <MetaItem icon={Hash} label="Identyfikator">
                  <code className="break-all font-mono text-xs font-normal text-muted-foreground">
                    {article.id}
                  </code>
                </MetaItem>
              </dl>
            </div>
          </section>
        </aside>
      </div>

      <ResponseVariantModalsSection
        isOpen={responseVariantModal.isOpen}
        type={responseVariantModal.type}
        onClose={responseVariantModal.close}
        variant={responseVariantModal.variant}
      />

      <ArticleModalsSection
        type={articleModal.type}
        isOpen={articleModal.isOpen}
        onClose={articleModal.close}
        article={articleModal.article}
      />
    </div>
  );
}
