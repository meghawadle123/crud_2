
export interface Iproduct{
    productname: string;
    brand: string;
    price: string;
    imageurl: string;
    productid: string;
}

export interface Iresprod{
    msg:string;
    data:Iproduct;
}