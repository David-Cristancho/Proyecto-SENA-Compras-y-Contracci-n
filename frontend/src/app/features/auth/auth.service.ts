import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResult {
  status: 'not-configured';
  message: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  login(_credentials: LoginCredentials): Observable<LoginResult> {
    console.log('ingreso sin novedad');
    return of({
      status: 'not-configured',
      message:
        'El formulario es válido, pero el inicio de sesión aún no está conectado al servidor.',
    });
  }
}
