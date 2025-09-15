import { Book } from "./book";
import { Library } from "./library";

const Book1 = new Book(1, "C.V.RAMAN", "Thakur");
const Book2 = new Book(2, "A.P.J.Kalam", "Raman J");

const library = new Library();
library.additems(Book1);
library.additems(Book2);

console.log(`Book_author : ${Book2.Author} `);
