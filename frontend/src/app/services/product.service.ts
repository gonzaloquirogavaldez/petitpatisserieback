import { Observable } from 'rxjs';
import { Product } from './../models/Products';
import { Injectable } from '@angular/core';
//import { sample_categories, sample_products } from '../data/data';
import { Category } from '../models/Categories';
import { HttpClient } from '@angular/common/http';
import { map, switchMap } from 'rxjs/operators';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private url:string =environment.apiUrl

  constructor(private http: HttpClient) { }


  getAll(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.url}/product`);
  }

  deleteProduct(id: string): Observable<string> {
    console.log(id)
    return this.http.delete<string>(`${this.url}/product/${id}`);
  }

  postProduct(body: any): Observable<any> {
    return this.http.post<any>(`${this.url}/product`, body);
  }

  putProduct(id:string,body: any): Observable<any> {
    console.log('==>',body)
    return this.http.put<any>(`${this.url}/product/${id}`, body);
  }

  getAllCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.url}/category`);
  }

  getAllProductBySearchTerm(searchTerm: string): Observable<Product[]> {
    return this.getAll()
      .pipe(
        map(products => {
          return products.filter(product => product.title.toLowerCase().includes(searchTerm.toLowerCase()));
        })
      );
  }
}
