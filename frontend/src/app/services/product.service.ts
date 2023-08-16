import { Observable } from 'rxjs';
import { Product } from './../models/Products';
import { Injectable } from '@angular/core';
//import { sample_categories, sample_products } from '../data/data';
import { Category } from '../models/Categories';
import { HttpClient } from '@angular/common/http';
import { map, switchMap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private http: HttpClient) { }


  getAll(): Observable<Product[]> {
    return this.http.get<Product[]>('http://localhost:3000/products');
  }

  deleteProduct(id: string): Observable<string> {
    console.log(id)
    return this.http.delete<string>(`http://localhost:3000/products/${id}`);
  }

  postProduct(body: Product): Observable<string> {
    console.log(body)
    return this.http.post<string>(`http://localhost:3000/products`, body);
  }

  putProduct(body: Product): Observable<string> {
    return this.http.put<string>(`http://localhost:3000/products/${body.id}`, body);
  }

  getAllCategories(): Observable<Category[]> {
    return this.http.get<Category[]>('http://localhost:3000/category');
  }

  getAllProductBySearchTerm(searchTerm: string): Observable<Product[]> {
    return this.getAll()
      .pipe(
        map(products => {
          return products.filter(product => product.title.toLowerCase().includes(searchTerm.toLowerCase()));
        })
      );
  }

  /*
    getAllProductBySearchTerm(searchTerm: string) {
      return this.getAll().filter(f => f.title.toLowerCase().includes(searchTerm.toLowerCase()))
    }

    getAllProductByCategory(category: string): Product[] {
      return this.getAll().filter(f => f.category?.includes(category.toLowerCase()));
    }

    getProductById(productId: Product): Product {
      return this.getAll().find(f => f.id === productId.id)?? new Product();
    }*/
}
