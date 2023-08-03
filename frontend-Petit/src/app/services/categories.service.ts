import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Category } from '../models/Categories';
import { HttpClient } from '@angular/common/http';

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

  addCategories(body:any): Observable<string> {
    const {title}= body;
    return this.http.post<string>(`http://localhost:3000/category?category=${title}`, {});
  }

  addType(body:Category): Observable<string> {
    return this.http.post<string>(`http://localhost:3000//category?category=${body}`, {});
  }
  addSubtype(body:Category): Observable<string> {
    return this.http.post<string>(`http://localhost:3000//category?category=${body}`, {});
  }
}
