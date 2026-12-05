import { useMutation } from "@tanstack/react-query";
import { userArticleLabelsService } from "../../../services/user-article-labels/use-user-article-labels.service";

export const useSetUserArticleLabelMutation = () => {
  return useMutation({
    mutationFn: (payload: unknown) =>
      userArticleLabelsService.setLabel(payload),
  });
};
