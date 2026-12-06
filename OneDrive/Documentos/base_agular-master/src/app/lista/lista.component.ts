import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-lista',
  standalone: true,
  templateUrl: './lista.component.html',
  styleUrl: './lista.component.css'
})
export class ListaComponent {
  @Input() tituloLista: string = 'Lista';
  @Input() items: string[] = [];
}
