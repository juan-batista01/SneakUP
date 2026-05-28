import { Component, Input } from '@angular/core';
import { CarritoProducto, CarritoService } from '../../Services/carrito.service';

@Component({
  selector: 'app-card-producto',
  imports: [],
  templateUrl: './card-producto.component.html',
  styleUrl: './card-producto.component.css'
})
export class CardProductoComponent {

@Input() Precio: number= 0;
@Input() nombre:string = '';
@Input() descripcion:string = '';
@Input() URLimagen:string='';



constructor(private carrito:CarritoService){}

agregarProducto(){
  this.carrito.agregarProducto(  {
    id: Math.random(),
    nombre: this.nombre,
    precio: this.Precio
  });

  console.log(this.carrito.obtenerCarrito())
}



}
