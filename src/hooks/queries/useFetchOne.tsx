import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

export const useFetchOne = ({
  endpoint,
  id,
}: {
  endpoint: string;
  id: number;
}) => {
  return useQuery({
    queryKey: [endpoint, id],
    queryFn: () => api.get(`${endpoint}/${id}`).then((r) => r.data),
    enabled: !!id,
  });
};
