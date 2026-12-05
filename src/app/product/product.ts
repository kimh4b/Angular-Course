import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class Product {
  name = input<string>();
  price = input<number>();
  isAvailable = input<boolean>();

  

}
