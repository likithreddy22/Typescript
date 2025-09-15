"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Library = void 0;
var Library = /** @class */ (function () {
    function Library() {
        this.item = [];
    }
    Library.prototype.additems = function (book) {
        this.item.push(book);
    };
    Library.prototype.removeitem = function (id) {
        this.item = this.item.filter(function (book) { return id !== id; });
    };
    Library.prototype.listBooks = function () {
        return this.item;
    };
    return Library;
}());
exports.Library = Library;
