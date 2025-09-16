import { Component, OnInit, inject } from "@angular/core";
import { Product } from "../../modelo/product";
import { ProductoServicio } from "../../servicios/product.service";
import { CarritoService } from '../../servicios/carrito.service';
import { CommonModule } from "@angular/common";


@Component({
selector:'app-catalogo',
imports:[CommonModule],
templateUrl:'./catalogo.component.html',
styleUrls:['./catalogo.component.css'],
standalone: true,
})

export class CatalogoComponent implements OnInit{
    private carritoService = inject(CarritoService);
    productos:Product[]=[];
    constructor(private ProductoServicio:ProductoServicio){}
    async ngOnInit() {
        this.productos = await this.ProductoServicio.getProductos();
        console.log(this.productos);
    }
    agregar(producto: Product) {
    this.carritoService.agregar(producto);
    }
    trackById(index: number, item: Product) {
    return item.id;
    }

}

