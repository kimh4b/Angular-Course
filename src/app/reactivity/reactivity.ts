import { Component, signal, computed, effect } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-reactivity',
  styleUrl: './reactivity.css',
  templateUrl: './reactivity.html',
})
export class Reactivity {
  quantity = signal(1);
  price = signal(100);

  // computed() signal value is auto calculated from other signal
  total = computed(() => {
    return this.quantity() * this.price();
  });

  constructor(){
    effect(() => {
      console.log('Quantity:', this.quantity());
    })
  }

  // update() update current value
  increaseQuantity() {
    this.quantity.update((value) => value + 1);
  }

  decreaseQuantity(){
    if(this.quantity() > 1){
      this.quantity.update((value) => value - 1);
    }
  }

  // set() replace current value
  resetQuantity(){
    this.quantity.set(1);
  }
}
