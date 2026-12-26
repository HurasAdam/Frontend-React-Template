import { zodResolver } from "@hookform/resolvers/zod";
import type { AxiosError } from "axios";
import { Loader } from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";
import { useNavigate, useOutletContext, useParams } from "react-router-dom";
import { toast } from "sonner";

import { Button } from "../../../../../../components/ui/button";
import { useAddWorkspaceArticle } from "../../../../../../hooks/workspace-articles/actions/add";
import {
  addWorkspaceArticleSchema,
  type AddWorkspaceArticleFormData,
} from "../../../../../../validation/workspace-article/add";
import { WorkspaceArticleForm } from "../forms/NewWorkspaceArticleForm";

type OutletContext = {
  folders: unknown[];
};

export const NewWorkspaceArticlePage = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const { folders } = useOutletContext<OutletContext>();

  const { addWorkspaceArticle, isAddPending } = useAddWorkspaceArticle();

  const form = useForm<AddWorkspaceArticleFormData>({
    resolver: zodResolver(addWorkspaceArticleSchema),
    defaultValues: {
      folderId: "",
      label: undefined,
      title: "",
      responseVariant: {
        variantName: "Wersja 1",
        variantContent: "",
      },
    },
  });

  const onSubmit = async (payload: AddWorkspaceArticleFormData) => {
    if (!id) {
      toast.error("Nie można utworzyć artykułu", {
        description: "Brakuje identyfikatora biblioteki.",
      });
      return;
    }

    try {
      await addWorkspaceArticle({ workspaceId: id, payload });

      toast.success("Dodano nowy artykuł");

      navigate(`/workspace/${id}/folders/${payload.folderId}`);
    } catch (error) {
      const { status } = error as AxiosError;

      if (status === 403) {
        toast.error("Brak uprawnień", {
          description:
            "Nie masz uprawnień do dodawania artykułów w tej kolekcji.",
        });
        return;
      }

      if (status === 409) {
        toast.error("Nie można dodać artykułu", {
          description:
            "W tym folderze znajduje się już artykuł o takim tytule. Tytuł musi być unikalny w obrębie folderu.",
        });
        return;
      }

      toast.error("Wystąpił błąd podczas dodawania artykułu.");
    }
  };

  return (
    <FormProvider {...form}>
      <div className="flex min-h-[calc(100vh-4rem)] flex-col lg:py-8">
        <main className="flex-1">
          <WorkspaceArticleForm folders={folders} />
        </main>

        <footer className="sticky bottom-0 border-t border-border/70 bg-background/90 backdrop-blur-xl">
          <div className="mx-auto flex max-w-8xl items-center justify-end gap-3 px-6 py-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate(-1)}
              disabled={isAddPending}
            >
              Anuluj
            </Button>

            <Button
              type="button"
              onClick={form.handleSubmit(onSubmit)}
              disabled={isAddPending}
              className="min-w-[160px]"
            >
              {isAddPending ? (
                <>
                  <Loader className="mr-2 size-4 animate-spin" />
                  Zapisywanie...
                </>
              ) : (
                "Utwórz artykuł"
              )}
            </Button>
          </div>
        </footer>
      </div>
    </FormProvider>
  );
};
