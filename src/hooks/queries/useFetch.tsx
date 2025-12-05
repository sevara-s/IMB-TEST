import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

export const useFetch = ({
  endpoint,
  params,
}: {
  endpoint: string;
  params: number;
}) => {
 return useQuery({
    queryKey: [endpoint, JSON.stringify(params)],
    queryFn: () => api.get(endpoint, { params }).then((r) => r.data),
  });
};
