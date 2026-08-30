import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { authInterceptor } from './auth.interceptor';

describe('authInterceptor', () => {
  let http: HttpClient;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpClient);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
    localStorage.clear();
  });

  it('should send only the access token as Bearer credentials', () => {
    localStorage.setItem('session', JSON.stringify({ access_token: 'token-prueba' }));

    http.get('/recurso-protegido').subscribe();

    const request = httpTesting.expectOne('/recurso-protegido');
    expect(request.request.headers.get('Authorization')).toBe('Bearer token-prueba');
    request.flush({});
  });

  it('should omit credentials and remove an invalid session', () => {
    localStorage.setItem('session', 'sesion-invalida');

    http.get('/recurso-publico').subscribe();

    const request = httpTesting.expectOne('/recurso-publico');
    expect(request.request.headers.has('Authorization')).toBeFalse();
    expect(localStorage.getItem('session')).toBeNull();
    request.flush({});
  });
});
