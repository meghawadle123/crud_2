import { Injectable } from '@angular/core';
import { Iproduct, Iresprod } from '../models/product';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  

 productsData:Array<Iproduct> = [
  {
    productname: "Apple",
    brand: "Fresh Farm",
    price: "120",
    imageurl: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce",
    productid: "F101"
  },
  {
    productname: "Orange",
    brand: "Citrus Farm",
    price: "90",
    imageurl: "https://images.unsplash.com/photo-1580052614034-c55d20bfee3b",
    productid: "F103"
  },
  {
    productname: "Mango",
    brand: "Alphonso Farm",
    price: "150",
    imageurl: "https://images.unsplash.com/photo-1553279768-865429fa0078",
    productid: "F104"
  },
  {
    productname: "Strawberry",
    brand: "Berry Fresh",
    price: "180",
    imageurl: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6",
    productid: "F105"
  },
  {
    productname: "Pineapple",
    brand: "Tropical Fruits",
    price: "110",
    imageurl: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba",
    productid: "F106"
  }
];

EditSubObj$:Subject<Iproduct>=new Subject();
  constructor() { }

  FetchAllProd():Observable<Array<Iproduct>>{
    return of(this.productsData)
  }

  createProd(product:Iproduct):Observable<Iresprod>{
    this.productsData.push(product);
    let res={
      msg:'the product is Added Succesfully',
      data:product
    }
    return of(res)
  }

  onRemove(id:string):Observable<Iresprod>{
    let getindex=this.productsData.findIndex(t=>t.productid===id);
    let removedItem=this.productsData.splice(getindex,1);
    let res={
      msg:'The product is removed Succesfully',
      data:removedItem[0]
    }
    return of(res)
  }

  onupdate(product:Iproduct):Observable<Iresprod>{
    let getindex=this.productsData.findIndex(t=>t.productid===product.productid);
    this.productsData[getindex]=product;
    let res={
      msg:'The product is Updated Succesfully !!!',
      data:product
    }
    return of(res)
  }
}
