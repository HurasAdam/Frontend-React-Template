import { useQuery } from "@tanstack/react-query";
import { jstProjectsService } from "../../../services/jst-projects/jst-projects.service";

export const useFindJstProjectsQuery = () => {
  return useQuery({
    queryKey: ["jst-projects"],
    queryFn: () => jstProjectsService.find(),
  });
};

export const useFindPublicJstProjectsQuery = () => {
  return useQuery({
    queryKey: ["public-jst-projects"],
    queryFn: () => jstProjectsService.findPublic(),
  });
};

export const useFindJstProjectQuery = (projectId?: string) => {
  return useQuery({
    queryKey: ["jst-project", projectId],
    queryFn: () => jstProjectsService.findOne(projectId!),
    enabled: !!projectId,
  });
};
