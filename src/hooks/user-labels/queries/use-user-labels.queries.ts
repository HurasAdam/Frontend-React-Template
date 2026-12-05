import { useQuery } from "@tanstack/react-query";
import { userLabelsService } from "../../../services/user-labels/user-labels.service";

export const useFindMyLabelsQuery = () => {
  return useQuery({
    queryKey: ["my-labels"],
    queryFn: () => userLabelsService.findMyLabels(),
  });
};
