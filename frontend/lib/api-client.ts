const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

interface FetchConfig extends RequestInit {
  throwOnError?: boolean;
}

class ApiClient {
  private getAccessToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('accessToken');
    }
    return null;
  }

  private setAccessToken(token: string): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('accessToken', token);
    }
  }

  private clearTokens(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('userId');
      localStorage.removeItem('role');
      localStorage.removeItem('user');
    }
  }

  private async refreshToken(): Promise<string | null> {
    try {
      const response = await fetch(`${API_URL}/auth/refresh`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        this.setAccessToken(data.accessToken);
        return data.accessToken;
      } else {
        this.clearTokens();
        window.location.href = '/sign-in';
        return null;
      }
    } catch (error) {
      this.clearTokens();
      window.location.href = '/sign-in';
      return null;
    }
  }

  private async request<T>(
    url: string,
    options: FetchConfig = {}
  ): Promise<T> {
    const { throwOnError = true, ...fetchOptions } = options;

    const headers = {
      'Content-Type': 'application/json',
      ...fetchOptions.headers,
    };

    const token = this.getAccessToken();
    if (token) {
      (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
    }

    let response = await fetch(`${API_URL}${url}`, {
      ...fetchOptions,
      headers,
      credentials: 'include',
    });

    if (response.status === 401) {
      const newToken = await this.refreshToken();
      if (newToken) {
        (headers as Record<string, string>)['Authorization'] = `Bearer ${newToken}`;
        response = await fetch(`${API_URL}${url}`, {
          ...fetchOptions,
          headers,
          credentials: 'include',
        });
      }
    }

    if (!response.ok && throwOnError) {
      const error = new Error(`API Error: ${response.status} ${response.statusText}`);
      (error as any).status = response.status;
      throw error;
    }

    const data = await response.json();
    return data;
  }

  async get<T>(url: string, options?: FetchConfig): Promise<T> {
    return this.request<T>(url, { ...options, method: 'GET' });
  }

  async post<T>(url: string, body?: any, options?: FetchConfig): Promise<T> {
    return this.request<T>(url, {
      ...options,
      method: 'POST',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  async put<T>(url: string, body?: any, options?: FetchConfig): Promise<T> {
    return this.request<T>(url, {
      ...options,
      method: 'PUT',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  async patch<T>(url: string, body?: any, options?: FetchConfig): Promise<T> {
    return this.request<T>(url, {
      ...options,
      method: 'PATCH',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  async delete<T>(url: string, options?: FetchConfig): Promise<T> {
    return this.request<T>(url, { ...options, method: 'DELETE' });
  }
}

export const apiClient = new ApiClient();
