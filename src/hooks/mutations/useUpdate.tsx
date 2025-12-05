import { useMutation, useQueryClient } from "@tanstack/react-query";

import { api } from "@/lib/api";

export const useCreate = (endpoint: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({id,data}:{id:number,data:unknown}) => api.put(`${endpoint}/${id}`, data).then((r) => r.data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [endpoint] }),
  });
};
