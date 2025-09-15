
export let myFullname:string = "Virat Kohli";

export class product{
    pId:number;
    pName:string;
    pPrice:number;

    constructor(id:number,name:string,price:number){
        this.pId = id;
        this.pName = name;
        this.pPrice = price;
    }

    productDetails(){
        return `name:${this.pId}, name:${this.pName},price:${this.pPrice}`;
        
    }
}