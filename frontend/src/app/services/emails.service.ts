import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class EmailsService {
  private url:string= environment.apiUrl

  constructor(private http: HttpClient) { }


  booking(body: any): Observable<any> {
    return this.http.post<any>(`${this.url}/email/booking`, body);
  }

  contact(body: any): Observable<any> {
    return this.http.post<any>(`${this.url}/email/contact`, body);
  }

  news(body: any): Observable<any> {
    return this.http.post<any>(`${this.url}/email/news`, body);
  }

  payEmail(body: any): any {
    return this.http.post<any>(`${this.url}/pay/create-order-email`, body);
  }

}
