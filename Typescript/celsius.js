var Temperature = /** @class */ (function () {
    function Temperature() {
        this._celsius = 0;
    }
    Object.defineProperty(Temperature.prototype, "celsius", {
        set: function (val) {
            if (val < -273.15) {
                console.log("Temperature below -273.15 is not valid");
            }
            else {
                this._celsius = val;
            }
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Temperature.prototype, "cel", {
        get: function () {
            return this._celsius;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Temperature.prototype, "fahrenheit", {
        get: function () {
            return this._celsius * 9 / 5 + 32;
        },
        enumerable: false,
        configurable: true
    });
    return Temperature;
}());
var temp = new Temperature();
temp.celsius = 30;
console.log("temp in celsius : ", temp.celsius);
console.log("Temperature in Fahrenheit:", temp.fahrenheit);
