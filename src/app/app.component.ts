import { Component } from '@angular/core';
import { isEmpty } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  title = 'Item-List';
  items = ['Milk', 'Coffee', 'Sugar'];
  newItem = '';

  addItem() {
    if (this.newItem.trim()) {
      this.items.push(this.newItem);
    }
    this.newItem = '';
  }

  deleteItem() {
    if (this.items) {
      this.items.pop();
    }
  }

  removeItem(index: number) {
    this.items.splice(index, 1);
  }

  clearList() {
    this.items = [];
  }
}
