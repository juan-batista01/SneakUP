import { Component, inject } from '@angular/core';
import { BaseDatosService, Producto } from '../../Services/base-datos.service';
import { CardProductoComponent } from "../../Components/card-producto/card-producto.component";
import { TitleStoreComponent } from "../../Components/title-store/title-store.component";

@Component({
  selector: 'app-store-page',
  imports: [CardProductoComponent, TitleStoreComponent],
  templateUrl: './store-page.component.html',
  styleUrl: './store-page.component.css'
})
export class StorePageComponent {

    private BaseDatosService = inject(BaseDatosService);
  productos: Producto[] = [];

  ngOnInit(): void {
    this.BaseDatosService.getProductos().subscribe(data => {
      this.productos = data;
    });
  }


}
