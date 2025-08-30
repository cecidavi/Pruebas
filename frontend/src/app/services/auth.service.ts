import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private base = `${environment.apiBase}/auth`; // 👈 usamos /api/auth

  login(username: string, password: string) {
    return this.http.post<{ access: string, refresh: string }>(
      `${this.base}/login/`,
      { username, password }
    );
  }

  refresh(refresh: string) {
    return this.http.post<{ access: string }>(
      `${this.base}/refresh/`,
      { refresh }
    );
  }

  saveTokens(tokens: { access: string; refresh: string }) {
    localStorage.setItem('token', tokens.access);
    localStorage.setItem('refresh', tokens.refresh);
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('refresh');
  }
}
