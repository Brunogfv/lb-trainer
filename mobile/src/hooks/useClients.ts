import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/services/api';
import { ENDPOINTS } from '@/constants/api';
import { ApiResponse, PagedResponse } from '@/types/api';
import { Client, ClientFormData } from '@/types/client';

export function useClients(page = 0, size = 20) {
  return useQuery({
    queryKey: ['clients', page, size],
    queryFn: () =>
      api.get<ApiResponse<PagedResponse<Client>>>(ENDPOINTS.CLIENTS, {
        params: { page, size },
      }).then((r) => r.data),
  });
}

export function useClient(id: string) {
  return useQuery({
    queryKey: ['clients', id],
    queryFn: () =>
      api.get<ApiResponse<Client>>(`${ENDPOINTS.CLIENTS}/${id}`).then((r) => r.data),
    enabled: !!id,
  });
}

export function useCreateClient() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: ClientFormData) =>
      api.post<ApiResponse<Client>>(ENDPOINTS.CLIENTS, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['clients'] }),
  });
}

export function useUpdateClient() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<ClientFormData> }) =>
      api.put<ApiResponse<Client>>(`${ENDPOINTS.CLIENTS}/${id}`, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['clients'] }),
  });
}
