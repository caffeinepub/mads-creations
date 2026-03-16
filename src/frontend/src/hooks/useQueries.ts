import { useMutation, useQuery } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useTestimonials() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["testimonials"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllTestimonials();
    },
    enabled: !!actor && !isFetching,
  });
}

export function usePortfolioProjects() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["portfolioProjects"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPortfolioProjects();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitContactInquiry() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      email: string;
      phone: string;
      message: string;
      projectType: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitContactInquiry(
        data.name,
        data.email,
        data.phone,
        data.message,
        data.projectType,
      );
    },
  });
}
