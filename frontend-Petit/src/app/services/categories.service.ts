import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Category } from '../models/Categories';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class CategoriesService {

  constructor(private http: HttpClient) { }

  getAllCategories(): Observable<Category[]> {
    return this.http.get<Category[]>('http://localhost:3000/category/viewCategories');
  }

  getChildOfNodo(id: string): Observable<string> {
    return this.http.get<string>(`http://localhost:3000/category/children/${id}`);
  }

  deleteNodo(id: string): Observable<string> {
    console.log(id)
    return this.http.delete<string>(`http://localhost:3000/category/${id}`);
  }

  addCategories(body: any): Observable<string | null> {
    const { title } = body;
    return this.http.post<string>(`http://localhost:3000/category?category=${title}`, {})
  }

  addType(body: any): Observable<string> {
    const { id, title } = body;
    return this.http.post<string>(`http://localhost:3000/category/type?category=${id}&type=${title}`, {});
  }
  addSubtype(body: any): Observable<string> {
    const { id, title } = body;
    return this.http.post<string>(`http://localhost:3000/category/subtype?type=${id}&subtype=${title}`, {});
  }

  updateCategory(body: any):Observable<string> {
    return this.http.put<string>(`http://localhost:3000/category/${body.id}`,body);
  }
}
