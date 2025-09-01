
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class DataService {
  getNames(): string[] {
    return ['Amr', 'Nana', 'Amira', 'Akarm', 'Akmal'];
  }
}
