import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../data';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2 style="color:red">Names List</h2>
    <ul>
      <li *ngFor="let n of names">{{ n }}</li>
    </ul>
  `,
})
export class HomeComponent {
  names: string[] = [];
  constructor(private data: DataService) {
    this.names = this.data.getNames();
  }
}
