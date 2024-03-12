import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, CanLoad, Route, Router, RouterStateSnapshot, UrlSegment, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '../auth/services/auth.service';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ValidarTokenGuard implements CanActivate, CanLoad {

  constructor(private authServ:AuthService, private router:Router){}

  canActivate(): Observable<boolean> | boolean  {
    //console.log('canActivate')
    return this.authServ.validarToken()
    .pipe(
      tap(valid=>{
        if(!valid){
          this.router.navigateByUrl('/account/login')
        }
      })
    );
  }
  canLoad(): Observable<boolean> | boolean  {
    //console.log('canLoad')
    return this.authServ.validarToken()
    .pipe(
      tap(valid=>{
        if(!valid){
          this.router.navigateByUrl('/account/login')
        }
      })
    );
  }
}
