import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-saludo',
  standalone: true,
  templateUrl: './saludo.component.html',
  styleUrl: './saludo.component.css'
})
export class SaludoComponent {
  @Input() contador: number = 0;
  @Input() colorFondo: string = '#eeeeee';

  @Output() incrementar = new EventEmitter<number>();

  sumar() {
    this.incrementar.emit(this.contador + 1);
  }
}
