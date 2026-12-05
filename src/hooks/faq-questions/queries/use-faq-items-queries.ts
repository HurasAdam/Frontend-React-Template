import { useQuery } from "@tanstack/react-query";
import { faqQuestionService } from "../../../services/faq-questions/faq-question.service";

export const useFindItemsByFaqIdQuery = (faqId: string) => {
  return useQuery({
    queryKey: ["faq-items", faqId],
    queryFn: () => faqQuestionService.findByFaqId(faqId),
    enabled: !!faqId,
  });
};
