import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { tap } from 'rxjs/internal/operators/tap';

import { of } from 'rxjs/internal/observable/of';

interface Product {
  id: number;
  title: string;
  body: string;
  userId: number;
}

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  
  private apiUrl = 'https://jsonplaceholder.typicode.com/posts';

  // LRU Cache
  private cache = new Map<string, Product[]>();
  private capacity = 3;

  constructor(private http: HttpClient) {}

  getProducts(): Observable<Product[]> {

    // ✅ Check cache first
    if (this.cache.has(this.apiUrl)) {
      const cachedData = this.cache.get(this.apiUrl)!;

      // Move to most recent
      this.cache.delete(this.apiUrl);
      this.cache.set(this.apiUrl, cachedData);

      console.log('From Cache ✅');
      return of(cachedData);
    }

    // If not in cache → call API
    return this.http.get<Product[]>(this.apiUrl).pipe(
      tap((data) => {

        // Remove oldest if capacity exceeded
        if (this.cache.size >= this.capacity) {
          const oldestKey = this.cache.keys().next().value;
          if (typeof oldestKey === 'string') {
            this.cache.delete(oldestKey);
          }
        }

        // Add new data
        this.cache.set(this.apiUrl, data);

        console.log('From API 🌐');
      })
    );
  }
}

