import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthenticatedUser {
  id: number;
  name: string;
  email: string;
  role: string;
}

export interface LoginResult {
  accessToken: string;
  expiresAt: string;
  user: AuthenticatedUser;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:5000';
  private accessTokenValue = '';
  readonly currentUser = signal<AuthenticatedUser | null>(null);

  login(credentials: LoginCredentials): Observable<LoginResult> {
    return this.http
      .post<LoginResult>(`${this.apiUrl}/api/auth/login`, credentials)
      .pipe(
        tap((result) => {
          this.accessTokenValue = result.accessToken;
          this.currentUser.set(result.user);
        }),
      );
  }

  get accessToken(): string {
    return this.accessTokenValue;
  }

  get isAuthenticated(): boolean {
    return this.accessTokenValue.length > 0;
  }

  logout(): void {
    this.accessTokenValue = '';
    this.currentUser.set(null);
  }
}
