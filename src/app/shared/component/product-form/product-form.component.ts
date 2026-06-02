import { Component, OnInit, ViewChild } from '@angular/core';
import { Iproduct } from '../../models/product';
import { NgForm } from '@angular/forms';
import { ProductService } from '../../service/product.service';
import { SnackBarService } from '../../service/snack-bar.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {
IsInEditMode:boolean=false;

EditObj!:Iproduct
@ViewChild('prodForm')prodForm!:NgForm
  constructor(private _productService:ProductService,
    private _matsncakbar:SnackBarService
  ) { }

  ngOnInit(): void {
   this.onEdit()
  }

  onProductAdd(){
    let newobj:Iproduct={
      ...this.prodForm.value,
      productid:Date.now().toString()
    }
    this.prodForm.reset();
    this._productService.createProd(newobj).subscribe({
      next:data=>{
        this._matsncakbar.OpenSnackbar(data.msg)
      },
      error:err=>{
        this._matsncakbar.OpenSnackbar(err.msg)
      }
    })
  }

  onEdit(){
    this._productService.EditSubObj$.subscribe({
      next:data=>{
        this.IsInEditMode=true;
        this.EditObj=data;
        this.prodForm.form.patchValue(this.EditObj);
      }
    })
  }

  OnUpdate(){
    if(this.prodForm.valid){
    let Updated_obj:Iproduct={
      ...this.prodForm.value,
      productid:this.EditObj.productid
    }
    this.IsInEditMode=false;
    this.prodForm.reset();
    this._productService.onupdate(Updated_obj).subscribe({
      next:data=>{
        this._matsncakbar.OpenSnackbar(data.msg)
      }
    })
  }
}
}
