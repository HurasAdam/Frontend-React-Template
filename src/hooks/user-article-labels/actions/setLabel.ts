import { useQueryClient } from "@tanstack/react-query";
import { useSetUserArticleLabelMutation } from "../mutations/use-user-article-labels.mutation";

export const useSetUserArticleLabel = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending: isSetUserArticleLabelPending } =
    useSetUserArticleLabelMutation();

  const setUserArticleLabel = async (payload: {
    articleId: string;
    labelId: string;
  }) => {
    await mutateAsync(payload);

    await Promise.all([
      queryClient.invalidateQueries({
        queryKey: ["user-article-label"],
      }),
      queryClient.invalidateQueries({
        queryKey: ["my-labels"],
      }),
    ]);
  };

  return {
    setUserArticleLabel,
    isSetUserArticleLabelPending,
  };
};
