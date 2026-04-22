import { Component, inject, signal } from '@angular/core';
import { ProductService } from '../../service/product-service';
import { Spinner } from '../spinner/spinner';

@Component({
  selector: 'app-product-list',
  imports: [Spinner],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {

  private service=inject(ProductService);
  products=signal<any[]>([]);

  fetchProducts() {
    this.service.getProducts().subscribe((data: any) => {
        this.products.set(data);
      })
  }
}

