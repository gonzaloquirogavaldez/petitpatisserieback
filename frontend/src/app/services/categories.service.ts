import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Category, SubType, Type } from '../models/Categories';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { environment } from 'src/environments/environment';
@Injectable({
  providedIn: 'root'
})
export class CategoriesService {
  private url: string=environment.apiUrl;

  constructor(private http: HttpClient) { }

  getAllCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.url}/category`);
  }
  addCategories(body: any) {
    console.log(body)
    return this.http.post(`${this.url}/category`, body);
  }
  updateCategory(id: string, body: any) {
    return this.http.put(`${this.url}/category/${id}`, body);
  }
  deleteCategory(id: string) {
    return this.http.delete(`${this.url}/category/${id}`);
  }


  //tipos
  getAllTypes(): Observable<SubType[]> {
    return this.http.get<SubType[]>('${this.url}/type');
  }
  addType(body: any) {
    return this.http.post(`${this.url}/type`, body);
  }
  deleteType(id: string) {
    return this.http.delete(`${this.url}/type/${id}`);
  }
  updateType(id: string, body: any) {
    return this.http.put(`${this.url}/type/${id}`, body);
  }

  //subtipos
  addSubtype(body: any) {
    return this.http.post(`${this.url}/subtype`, body);
  }
  getAllSubtypes(): Observable<SubType[]> {
    return this.http.get<SubType[]>('${this.url}/subtype');
  }
  deleteSubtypes(id: string) {
    return this.http.delete(`${this.url}/subtype/${id}`);
  }
}
