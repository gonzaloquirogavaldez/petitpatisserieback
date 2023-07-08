import { Product } from './../models/Products';
import { Injectable } from '@angular/core';
import { sample_categories, sample_products } from '../data/data';
import { Category } from '../models/Categories';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor() { }

  getAll(): Product[] {
    return sample_products;
  }

  getAllProductBySearchTerm(searchTerm: string) {
    return this.getAll().filter(f => f.title.toLowerCase().includes(searchTerm.toLowerCase()))
  }

  getAllCategories(): Category[] {
    return sample_categories;
  }

  /*getAllProductByCategory(category: string): Product[] {
    return this.getAll().filter(f => f.category?.includes(category.toLowerCase()));
  }*/

  getProductById(productId: Product): Product {
    return this.getAll().find(f => f.id === productId.id)?? new Product();
  }
}
