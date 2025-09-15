class User{
    private uId:string = "ro@gmail.com";
    private uPass:string = "web@22";

    get _userid() {
        return  this.uId
    }
    set _userid(val:any) {
        this.uId=val;
       
    }

    get _userpass() {
        return  this.uPass
    }
    set _userpass(val:any) {
        this.uPass=val;
       
    }

    userDetails() {
        return `usid:${this.uId} pass:${this.uPass}`;

    }
}

let userobj = new User();
console.log(userobj._userid);
console.log(userobj._userpass);
userobj._userid = "hana@gmail.com";
userobj._userpass = "hana@22";
console.log(userobj._userid);
console.log(userobj._userpass);