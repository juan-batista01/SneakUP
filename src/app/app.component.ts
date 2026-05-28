import { Component, ElementRef, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TituloComponent } from "./Components/titulo/titulo.component";
import { FooterComponent } from "./Components/footer/footer.component";
import { ListaCompraComponent } from "./Components/lista-compra/lista-compra.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TituloComponent, FooterComponent, ListaCompraComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'SneakUP';
  fondo = 'none';

  cambiarFondo(nuevoColor: string) {
    this.fondo = nuevoColor;
  }


}
