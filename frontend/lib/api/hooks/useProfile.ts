import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { usersAPI } from '@/lib/api/modules/users';

export function useProfile() {
  const queryClient = useQueryClient();

  const { data, isLoading, error } = useQuery({
    queryKey: ['profile'],
    queryFn: () => usersAPI.getProfile(),
    retry: 1,
  });

  const updateProfileMutation = useMutation({
    mutationFn: (updates: Partial<any>) =>
      usersAPI.update(data?.id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] });
    },
  });

  const updatePasswordMutation = useMutation({
    mutationFn: (passwordData: any) =>
      usersAPI.getProfile(), // TODO: Use auth API instead
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] });
    },
  });

  return {
    profile: data,
    isLoading,
    error,
    updateProfile: updateProfileMutation.mutate,
    updatePassword: updatePasswordMutation.mutate,
    isUpdating: updateProfileMutation.isPending,
  };
}
