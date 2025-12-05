import { useMutation, useQueryClient } from "@tanstack/react-query";

import { api } from "@/lib/api";

export const useCreate = (endpoint: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: unknown) => api.post(endpoint, data).then((r) => r.data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [endpoint] }),
  });
};
