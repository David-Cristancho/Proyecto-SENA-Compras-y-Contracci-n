import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import {
  provideHttpClient,
  withInterceptors,
} from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { authInterceptor } from '../../core/auth.interceptor';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    service = TestBed.inject(AuthService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('posts credentials and keeps the authenticated user', async () => {
    const loginPromise = firstValueFrom(
      service.login({ email: 'usuario@example.com', password: 'ejemplo-seguro' }),
    );

    const request = httpTesting.expectOne(
      'http://localhost:5000/api/auth/login',
    );
    expect(request.request.method).toBe('POST');
    request.flush({
      accessToken: 'token-de-prueba',
      expiresAt: '2026-12-28T00:00:00Z',
      user: {
        id: 1,
        name: 'Usuario de prueba',
        email: 'usuario@example.com',
        role: 'Administrador',
      },
    });

    const result = await loginPromise;
    expect(result.accessToken).toBe('token-de-prueba');
    expect(service.accessToken).toBe('token-de-prueba');
    expect(service.isAuthenticated).toBe(true);
    expect(service.currentUser()?.name).toBe('Usuario de prueba');
  });
});
