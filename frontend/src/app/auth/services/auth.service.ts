import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthResponse, Usuario } from '../interfaces/interfaces';
import { map, catchError, tap } from 'rxjs/operators';
import { of, BehaviorSubject, Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private url: string = environment.apiUrl;
  private _usuario!: Usuario;
  private isLoggedInSubject: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  private userRoleSubject: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);

  isLoggedIn$: Observable<boolean> = this.isLoggedInSubject.asObservable();
  userRole$: Observable<boolean> = this.userRoleSubject.asObservable();

  private readonly USER_ROLE_KEY = 'user_role';

  get usuario() {
    return { ...this._usuario };
  }

  constructor(private http: HttpClient) {
    this.verificarEstadoToken();
    this.userRoleSubject.next(this.getUserRoleFromLocalStorage());
  }

  private verificarEstadoToken(): void {
    const token = localStorage.getItem('token');
    const estaAutenticado = !!token; // Verificar si el token existe
    this.isLoggedInSubject.next(estaAutenticado);
  }

  login(email: string, password: string) {
    const url = `${this.url}/user`;
    const body = { email, password }
    return this.http.post<AuthResponse>(url, body).pipe(
      tap(resp => {
        if (resp.ok) {
          localStorage.setItem('token', resp.token!)
          this._usuario = { uid: resp.uid!, name: resp.name!, email: resp.email!, rol: resp.rol! }
        }
      }),
      map(resp => {
        const r = {
          ok: resp.ok,
          rol: resp.rol
        }
        this.isLoggedInSubject.next(true);
        this.userRoleSubject.next(resp.rol!);
        localStorage.setItem(this.USER_ROLE_KEY, 'true');
        return r
      }),
      catchError(err => of(err.error.msg))
    );
  }

  validarToken() {
    const url = `${this.url}/user/renew`;
    const headers = new HttpHeaders().set('x-token', localStorage.getItem('token') || '');
    return this.http.get<AuthResponse>(url, { headers })
      .pipe(
        map(resp => {
          localStorage.setItem('token', resp.token!)
          this._usuario = { uid: resp.uid!, name: resp.name!, email: resp.email!, rol: resp.rol! }
          return resp.ok;
        }),
        catchError(err => of(false))
      )
  }
  register(body: any) {
    const url = `${this.url}/user/new`;
    return this.http.post<any>(url, body);
  }

  recuperarPass(email:string){
    const url = `${this.url}/user/reset-password-email`;
    return this.http.post<any>(url, email)
  }

  putUser(body:any){
    const {id}=body
    const url = `${this.url}/user/${id}`;
    return this.http.patch<any>(url, body)
  }

  logout(){
    localStorage.clear();
    this.isLoggedInSubject.next(false);
    this.userRoleSubject.next(false);
    localStorage.removeItem(this.USER_ROLE_KEY);

  }

  private getUserRoleFromLocalStorage(): boolean {
    return localStorage.getItem(this.USER_ROLE_KEY) === 'true';
  }
}

