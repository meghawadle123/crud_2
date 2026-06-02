import { Component, OnInit } from '@angular/core';
import { Iproduct } from '../../models/product';
import { ProductService } from '../../service/product.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';
import { SnackBarService } from '../../service/snack-bar.service';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent implements OnInit {
prodArr:Array<Iproduct>=[];
  constructor(private _productService:ProductService,
    private _matdialog:MatDialog,
    private _matsnackbar:SnackBarService
  ) { }

  ngOnInit(): void {
   this.featchAllprod();
  }

  trackbyFun(index:number,product:Iproduct){
    return product.productid;
  }

  featchAllprod(){
    this._productService.FetchAllProd().subscribe({
      next:data=>{
        this.prodArr=data;
      }
    })
  }

  onRemove(id:string){
    let config=new MatDialogConfig();
    config.width='350px';
    config.disableClose=true;
    config.data='Are You Sure?You Want to remove it !!!'
   let confirm= this._matdialog.open(GetconfirmComponent,config);
   confirm.afterClosed().subscribe({
    next:data=>{
      if(data){
        this._productService.onRemove(data).subscribe({
          next:data=>{
            this._matsnackbar.OpenSnackbar(data.msg)
          }
        })
      }
    }
   })
  }

  onEdit(product:Iproduct){
    this._productService.EditSubObj$.next(product);
  }
}
