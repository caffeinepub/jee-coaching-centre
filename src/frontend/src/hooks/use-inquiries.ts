import { createActor } from "@/backend";
import type { InquiryInput } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

type BackendWithMethods = {
  listInquiries: () => Promise<unknown[]>;
  submitInquiry: (input: {
    fullName: string;
    email: string;
    phone: string;
    class_: Record<string, null>;
    courseInterest: Record<string, null>;
    message: string;
  }) => Promise<unknown>;
};

export function useInquiries() {
  const { actor, isFetching } = useActor(createActor);

  return useQuery({
    queryKey: ["inquiries"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as unknown as BackendWithMethods).listInquiries();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitInquiry() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: InquiryInput) => {
      if (!actor) throw new Error("Backend not available");
      return (actor as unknown as BackendWithMethods).submitInquiry({
        fullName: input.fullName,
        email: input.email,
        phone: input.phone,
        class_: { [input.class_]: null },
        courseInterest: { [input.courseInterest]: null },
        message: input.message,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inquiries"] });
    },
  });
}
