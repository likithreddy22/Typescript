class Temperature{
    private _celsius : number = 0;

    set celsius(val : number){
        if (val < -273.15) {
            console.log(`Temperature below -273.15 is not valid`)
            
        } else {
            this._celsius = val
        }
    }
    

    get cel() {
        return this._celsius;
    }

    get fahrenheit(){
        return this._celsius * 9 / 5 + 32;
    }
   
}

let temp = new Temperature();
temp.celsius = 30;
console.log("Temperature in Fahrenheit:", temp.fahrenheit);
    