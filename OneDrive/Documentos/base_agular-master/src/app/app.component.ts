import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SaludoComponent } from './saludo/saludo.component';
import { ListaComponent } from './lista/lista.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, SaludoComponent, ListaComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  titulo: string = 'Mi primera app en Angular';
  contador: number = 0;
  colorFondo: string = '#dcefe2';
  horaCambio: string = '';

  tareas: string[] = [
    'Practicar componentes',
    'Usar @Input y @Output',
    'Probar el @for',
    'Entender el [(ngModel)]'
  ];

  cambiarContador(valor: number) {
    this.contador = valor;
  }

  sumar() {
    this.contador++;
  }

  restar() {
    this.contador--;
  }

  resetear() {
    this.contador = 0;
  }

  guardarHora() {
    const ahora = new Date();
    this.horaCambio = ahora.toLocaleTimeString();
  }
}
