import { useQueryClient } from "@tanstack/react-query";
import { useRemoveUserArticleLabelMutation } from "../mutations/use-user-article-labels.mutation";

export const useRemoveUserArticleLabel = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending: isRemoveUserArticleLabelPending } =
    useRemoveUserArticleLabelMutation();

  const removeUserArticleLabel = async (userArticleLabelId: string) => {
    await mutateAsync(userArticleLabelId);

    queryClient.invalidateQueries({
      queryKey: ["user-article-label"],
    });
  };

  return {
    removeUserArticleLabel,
    isRemoveUserArticleLabelPending,
  };
};
