interface Iperson{
    persondetails();
}

class Organization implements Iperson{
    pName:string;
    pContact:number;
    pAge:number;

    constructor(name:string,contact:number,age:number){
        this.pName = name;
        this.pContact = contact;
        this.pAge = age;
    }

    persondetails() {
        return `name:${this.pName}, contact:${this.pContact}, age:${this.pAge}`;
    }


}
let organization = new Organization("Virat",9101910111,23);
console.log(organization.persondetails());