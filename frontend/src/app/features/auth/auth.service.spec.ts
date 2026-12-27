import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthService);
  });

  it('states clearly that authentication is not configured', async () => {
    const result = await firstValueFrom(
      service.login({ email: 'aprendiz@example.com', password: 'ejemplo-seguro' }),
    );

    expect(result.status).toBe('not-configured');
    expect(result.message).toContain('aún no está conectado al servidor');
  });
});
