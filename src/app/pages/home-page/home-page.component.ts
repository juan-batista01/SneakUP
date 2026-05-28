import { Component } from '@angular/core';
import { PresentacionComponent } from "../../Components/presentacion/presentacion.component";
import { DeportistaSectionComponent } from "../../Components/deportista-section/deportista-section.component";
import { InicioDescripcionComponent } from "../../Components/inicio-descripcion/inicio-descripcion.component";

@Component({
  selector: 'app-home-page',
  imports: [PresentacionComponent, DeportistaSectionComponent, InicioDescripcionComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css'
})
export class HomePageComponent {

}
