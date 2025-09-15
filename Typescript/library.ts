import { Book } from "./book";

export class Library {
    private item : Book[] = [];

    additems(book : Book) {
        this.item.push(book);
    }

    removeitem(id : number) {
        this.item = this.item.filter(book => id !== id);
    }

    listBooks() : Book[] {
        return this.item;
        
        }



    }

    
