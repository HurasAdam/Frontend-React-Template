import { useQuery } from "@tanstack/react-query";
import { userArticleLabelsService } from "../../../services/user-article-labels/use-user-article-labels.service";

export const useFindUserArticleLabelByArticleIdQuery = (articleId: string) => {
  return useQuery({
    queryKey: ["user-article-label", articleId],
    queryFn: () => userArticleLabelsService.findByArticleId(articleId),
    enabled: !!articleId,
  });
};
