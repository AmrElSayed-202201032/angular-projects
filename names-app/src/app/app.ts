import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeComponent } from './home/home';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HomeComponent],
  template: `
    <h1 style="color:white">Welcome to Names App</h1>
    <app-home></app-home>
  `,
})
export class AppComponent {}
