import { Product } from "./product";

export class Cart {
    private items : Product[] = [];
    additem(product : Product) {
        this.items.push(product);
    }
    removeitem(ID : number){
        this.items = this.items.filter(item => item.ID !== ID);
    }
    gettotal() : number {
        return this.items.reduce((total, items) => total + items.Price, 0);
    }
    getItems() : Product[] {
        return this.items;
    }

}