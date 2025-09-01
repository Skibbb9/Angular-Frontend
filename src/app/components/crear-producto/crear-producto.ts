import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { producto } from '../../models/producto';
import { Router } from '@angular/router';
@Component({
  selector: 'app-crear-producto',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule, NgIf],
  templateUrl: './crear-producto.html',
  styleUrls: ['./crear-producto.css']
})
export class CrearProducto {
  productoForm: FormGroup;

  constructor(private fb: FormBuilder,
   private router: Router)
    {
    
    this.productoForm = this.fb.group({
      producto: ["", Validators.required],
      categoria: ["", Validators.required],
      ubicacion: ["", Validators.required],
      precio: ["", Validators.required],
    })

  }
  agregarProducto(){
    console.log(this.productoForm)

    const PRODUCTO: producto = {
      nombre: this.productoForm.get("producto")?.value,
       categoria: this.productoForm.get("categoria")?.value,
        ubicacion: this.productoForm.get("ubicacion")?.value,
         precio: this.productoForm.get("precio")?.value,
    }

    console.log (PRODUCTO)
    this.router.navigate(["/"]);
  }
}
