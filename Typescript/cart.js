"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Cart = void 0;
var Cart = /** @class */ (function () {
    function Cart() {
        this.items = [];
    }
    Cart.prototype.additem = function (product) {
        this.items.push(product);
    };
    Cart.prototype.removeitem = function (ID) {
        this.items = this.items.filter(function (item) { return item.ID !== ID; });
    };
    Cart.prototype.gettotal = function () {
        return this.items.reduce(function (total, items) { return total + items.Price; }, 0);
    };
    Cart.prototype.getItems = function () {
        return this.items;
    };
    return Cart;
}());
exports.Cart = Cart;
