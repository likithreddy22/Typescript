var Car = /** @class */ (function () {
    function Car(model, price, name) {
        this.Model = model;
        this.Price = price;
        this.Name = name;
        Car.allcars.push(this);
    }
    Car.getcount = function () {
        return Car.allcars.length;
    };
    Car.prototype.getModel = function () {
        return this.Model;
    };
    Car.prototype.getPrice = function () {
        return this.Price;
    };
    Car.prototype.getName = function () {
        return this.Name;
    };
    Car.allcars = [];
    return Car;
}());
var car1 = new Car("LMS01v", 2054000, "Skoda");
var car2 = new Car("CMV05V", 3134253, "Mahindra");
console.log("Count of cars : ".concat(Car.getcount()));
console.log("Name of Car : ".concat(car1.getName()));
