import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { LoadingService } from '../service/loading-service';
import { finalize, catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

export const httpInterceptor: HttpInterceptorFn = (req, next) => {

  const loadingService = inject(LoadingService);

  // Start loading
  loadingService.show();

  return next(req).pipe(

    // Handle errors
    catchError((error) => {
      alert(error.message || 'Something went wrong');
      return throwError(() => error);
    }),

    // Stop loading
    finalize(() => {
      loadingService.hide();
    })
  );
};