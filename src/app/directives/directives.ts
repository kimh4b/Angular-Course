import { Component } from '@angular/core';
import { CurrencyPipe, DatePipe, UpperCasePipe, LowerCasePipe } from '@angular/common';

interface Product{
  id: number,
  name: string,
  price: number,
  stock: number,
  createdAt: Date,
}

@Component({
  imports: [CurrencyPipe, DatePipe, UpperCasePipe, LowerCasePipe],
  selector: 'app-directives',
  styleUrl: './directives.css',
  templateUrl: './directives.html',
})
export class Directives {
  date = new Date();

  stocks: Product[] = [
    {id: 1, name: 'iPhone 17 pro max', price:2000, stock:10, createdAt: this.date},
    {id: 2, name: 'Samsung S25 Ultra', price:1200, stock:3, createdAt: this.date},
    {id: 3, name: 'MacBook Air M3', price:1500, stock:0, createdAt: this.date}
  ]


}
