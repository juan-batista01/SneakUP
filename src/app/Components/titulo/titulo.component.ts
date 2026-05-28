import { Component, ElementRef, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-titulo',
  imports: [RouterLink],
  templateUrl: './titulo.component.html',
  styleUrl: './titulo.component.css'
})
export class TituloComponent {

  @Output() colorChange = new EventEmitter<string>();

  cambiarColor() {
    this.colorChange.emit('block');
  }

}
