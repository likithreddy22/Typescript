var Organization = /** @class */ (function () {
    function Organization(name, contact, age) {
        this.pName = name;
        this.pContact = contact;
        this.pAge = age;
    }
    Organization.prototype.persondetails = function () {
        return "name:".concat(this.pName, ", contact:").concat(this.pContact, ", age:").concat(this.pAge);
    };
    return Organization;
}());
var organization = new Organization("Virat", 9101910111, 23);
console.log(organization.persondetails());
