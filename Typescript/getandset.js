var User = /** @class */ (function () {
    function User() {
        this.uId = "ro@gmail.com";
        this.uPass = "web@22";
    }
    Object.defineProperty(User.prototype, "_userid", {
        get: function () {
            return this.uId;
        },
        set: function (val) {
            this.uId = val;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(User.prototype, "_userpass", {
        get: function () {
            return this.uPass;
        },
        set: function (val) {
            this.uPass = val;
        },
        enumerable: false,
        configurable: true
    });
    User.prototype.userDetails = function () {
        return "usid:".concat(this.uId, " pass:").concat(this.uPass);
    };
    return User;
}());
var userobj = new User();
console.log(userobj._userid);
console.log(userobj._userpass);
userobj._userid = "hana@gmail.com";
userobj._userpass = "hana@22";
console.log(userobj._userid);
console.log(userobj._userpass);
