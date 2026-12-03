import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Product } from './product/product';

@Component({
  imports: [RouterOutlet, Product],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

  products = [
    {id: 1, name: "Iphone 17 ProMax", price: 2000, stock: 10},
    {id: 2, name: "Iphone 18 ProMax", price: 3000, stock: 10},
    {id: 3, name: "Iphone 19 ProMax", price: 4000, stock: 10},
    {id: 4, name: "Iphone 20 ProMax", price: 5000, stock: 10},
  ]

}
