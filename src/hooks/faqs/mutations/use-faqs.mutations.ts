import { useMutation } from "@tanstack/react-query";
import type { AddFaqPayload } from "../../../pages/admin/faqs/validation/add";
import { faqService } from "../../../services/faqs/faq.service";

export const useAddFaqMutation = () => {
  return useMutation({
    mutationFn: (payload: AddFaqPayload) => faqService.add(payload),
  });
};

export const useUpdateFaqTitleMutation = () => {
  return useMutation({
    mutationFn: ({ faqId, payload }: { faqId: string; payload: string }) =>
      faqService.updateTitle(faqId, payload),
  });
};

export const useUpdateFaqDescriptionMutation = () => {
  return useMutation({
    mutationFn: ({ faqId, payload }: { faqId: string; payload: string }) =>
      faqService.updateDescription(faqId, payload),
  });
};

export const useUpdateFaqIconMutation = () => {
  return useMutation({
    mutationFn: ({ faqId, payload }: { faqId: string; payload: string }) =>
      faqService.updateIcon(faqId, payload),
  });
};

export const useUpdateFaqStatusMutation = () => {
  return useMutation({
    mutationFn: (faqId: string) => faqService.updateStatus(faqId),
  });
};

export const useDeleteFaqMutation = () => {
  return useMutation({
    mutationFn: (faqId: string) => faqService.deleteOne(faqId),
  });
};
