import { Component, input, Input } from '@angular/core';

@Component({
  selector: 'app-targeta-deportista',
  imports: [],
  templateUrl: './targeta-deportista.component.html',
  styleUrl: './targeta-deportista.component.css'
})
export class TargetaDeportistaComponent {
  @Input() Nombre: string = '';
  @Input() Equipo:string ='';
  @Input() Posicion:string = '';
  @Input() Premio:string='';
  @Input() Redes:string = '';
  @Input() Descripcion:string='';

  redireccionar(){
    window.open(this.Redes,'_blank');
  }
}
