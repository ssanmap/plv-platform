import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'plv-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button class="plv-btn" [type]="type">
      <ng-content></ng-content>
    </button>
  `,
  styles: [`
    .plv-btn {
      background-color: #990000; /* Rojo Corporativo PlanVital */
      color: white;
      padding: 10px 20px;
      border: none;
      border-radius: 4px;
      font-family: sans-serif;
      cursor: pointer;
      transition: background-color 0.3s;
    }
    .plv-btn:hover {
      background-color: #00356B;
    }
  `]
})
export class Button {
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
}