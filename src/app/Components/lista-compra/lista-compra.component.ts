import { Component, ElementRef, EventEmitter, Output, ViewChild } from '@angular/core';
import { CarritoProducto, CarritoService  } from '../../Services/carrito.service';

@Component({
  selector: 'app-lista-compra',
  imports: [],
  templateUrl: './lista-compra.component.html',
  styleUrl: './lista-compra.component.css'
})
export class ListaCompraComponent {

  @Output() colorChange = new EventEmitter<string>();

  cambiarColor() {
    this.colorChange.emit('none');
  }







  carProducto:CarritoProducto[] = [];

  constructor(private carritoservice:CarritoService){}

    ngOnInit() {
    this.carritoservice.carrito$.subscribe(items => {
      this.carProducto = items;
    });
  }

    obtenerProducto(){
    this.carProducto = this.carritoservice.obtenerCarrito();
  }


  ProcederPago(){

    this.carritoservice.limpiarCarrito();
    this.cambiarColor();

  }






}
