class Car {
    Model : string;
    Price : number;
    Name : string;
    private static allcars : Car[] = [];

    constructor(model : string, price : number, name : string) {
        this.Model = model;
        this.Price = price;
        this.Name = name;
        Car.allcars.push(this);
    }

    static getcount() : number {
        return Car.allcars.length;
    }

    getModel() : string {
        return this.Model;
    }

    getPrice() : number {
        return this.Price;
    }

    getName() : string {
        return this.Name;
    }
}

let car1 = new Car("LMS01v", 2054000, "Skoda");
let car2 = new Car("CMV05V", 3134253, "Mahindra");

console.log(`Count of cars : ${Car.getcount()}`);
console.log(`Name of Car : ${car1.getName()}`);