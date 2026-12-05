import { useQuery } from "@tanstack/react-query";
import { faqService } from "../../../services/faqs/faq.service";

export const useFindFaqsQuery = () => {
  return useQuery({
    queryKey: ["faqs"],
    queryFn: () => faqService.find(),
  });
};

export const useFindOneByIdQuery = (faqId?: string) => {
  return useQuery({
    queryKey: ["faq", faqId],
    queryFn: () => faqService.findOneById(faqId!),
    enabled: !!faqId,
  });
};
