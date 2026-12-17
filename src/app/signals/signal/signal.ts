import { Component, computed, effect, inject, signal } from '@angular/core';
import { Data } from '../../services/data';

@Component({
  selector: 'app-signal',
  imports: [],
  templateUrl: './signal.html',
  styleUrl: './signal.css',
})
export class Signal {

  ssubjct = inject(Data);
  price = signal(500);
  quantity = signal(1);

  totalAmount = computed(() => this.price() * this.quantity())

  constructor() {
    effect(() => {
      console.log(`Total Amount: ${this.totalAmount()}`);
    })
  }

  increment() {
    this.quantity.update((q) => q + 1)

    // this.ssubjct.dataSubject.next(this.totalAmount());
  }

  decrement() {

    if (this.quantity() > 1) {
      this.quantity.update((q) => q - 1)
    }

    // this.ssubjct.dataSubject.next(this.totalAmount());

  }



}
