import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-data-binding',
  styleUrl: './data-binding.css',
  templateUrl: './data-binding.html',
})
export class DataBinding {

  name = 'iPhone 20 Pro Max';
  price = 5000;
  isAvailable = false;
  textColor = 'green';
  quantity: number = 1;

  increaseQuantity(){
    this.quantity++;
  }

  decreaseQuantity(){
    if(this.quantity > 1){
      this.quantity--;
    }
  }

  addToCard(){

  }
}
