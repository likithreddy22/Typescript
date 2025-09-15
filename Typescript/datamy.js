"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.product = exports.myFullname = void 0;
exports.myFullname = "Virat Kohli";
var product = /** @class */ (function () {
    function product(id, name, price) {
        this.pId = id;
        this.pName = name;
        this.pPrice = price;
    }
    product.prototype.productDetails = function () {
        return "name:".concat(this.pId, ", name:").concat(this.pName, ",price:").concat(this.pPrice);
    };
    return product;
}());
exports.product = product;
