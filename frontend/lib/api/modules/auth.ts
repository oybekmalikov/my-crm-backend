import { apiClient } from '../client';

export interface SignInDto {
  login: string;
  password: string;
}

export interface SignInResponseData {
  accessToken: string;
  userId: string;
  role: string;
}

export interface ApiEnvelope<T> {
  message: string;
  data: T;
  success: boolean;
}

export interface UpdatePasswordDto {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export const authAPI = {
  login: (dto: SignInDto) =>
    apiClient.post<ApiEnvelope<SignInResponseData>>('/auth/log-in', dto),

  logout: () => apiClient.post<ApiEnvelope<null>>('/auth/log-out'),

  updatePassword: (dto: UpdatePasswordDto) =>
    apiClient.post<ApiEnvelope<{ userId: string }>>('/auth/update-password', dto),
};
