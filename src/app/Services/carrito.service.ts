import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface CarritoProducto {
  id: number;
  nombre: string;
  precio: number;
  cantidad?: number;
}

@Injectable({
  providedIn: 'root'
})

export class CarritoService {
  private productos:CarritoProducto[] = [];
  private carrito = new BehaviorSubject<CarritoProducto[]>([]);
  carrito$ = this.carrito.asObservable();

  agregarProducto(producto:CarritoProducto){
    const index = this.productos.findIndex(p=>p.id ===producto.id);

    if(index !== -1){
      this.productos[index].cantidad! +=1;
    } else {
      this.productos.push({ ...producto, cantidad: 1 });
    }

    this.carrito.next([...this.productos]);
}

  obtenerCarrito() {
    return [...this.productos];
  }


  limpiarCarrito() {
    this.productos = [];
    this.carrito.next(this.productos);
  }

}
