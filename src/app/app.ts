import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Product } from './product/product';
import { DataBinding } from './data-binding/data-binding';
import { Directives } from './directives/directives';
import { Reactivity } from './reactivity/reactivity';
@Component({
  imports: [RouterOutlet, Product, DataBinding, Directives, Reactivity],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

  products = [
    {id: 1, name: "Iphone 17 ProMax", price: 2000, isAvailable: true},
    {id: 2, name: "Iphone 18 ProMax", price: 3000, isAvailable: true},
    {id: 3, name: "Iphone 19 ProMax", price: 4000, isAvailable: true},
    {id: 4, name: "Iphone 20 ProMax", price: 5000, isAvailable: true},
  ]

}
