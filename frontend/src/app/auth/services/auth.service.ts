import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthResponse, Usuario } from '../interfaces/interfaces';
import { map, catchError, tap } from 'rxjs/operators';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private url: string = 'http://localhost:4000/api';
  private _usuario!:Usuario;

get usuario(){
  return {...this._usuario};
}

  constructor(private http: HttpClient) { }

  login(email: string, password: string) {
    const url = `${this.url}/auth`;
    const body= {email,password}
    return this.http.post<AuthResponse>(url, body).pipe(
      tap(resp=>{
        if(resp.ok){
          localStorage.setItem('token', resp.token!)
          this._usuario = {uid: resp.uid!, name: resp.name!, email: resp.email!}
        }
      }),
      map( resp=> resp.ok),
      catchError(err=> of(err.error.msg))
    );
  }

  validarToken(){
    const url = `${this.url}/auth/renew`;
    const headers=new HttpHeaders().set('x-token',localStorage.getItem('token')||'');
    return this.http.get<AuthResponse>(url,{headers})
    .pipe(
        map(resp=>{
          localStorage.setItem('token', resp.token!)
          this._usuario = {uid: resp.uid!, name: resp.name!, email: resp.email!}
          return resp.ok;
        }),
        catchError(err=> of(false))
        )
  }
}
