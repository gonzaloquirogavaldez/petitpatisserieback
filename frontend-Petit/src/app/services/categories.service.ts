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
    return this.http.get<Category[]>('http://localhost:3000/category');
  }

  getChildOfNodo(id: string): Observable<string> {
    return this.http.get<string>(`http://localhost:3000/category/children/${id}`);
  }

}
