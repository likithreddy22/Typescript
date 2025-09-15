interface studentDetails{
    calculate();
    }
     
    class Student implements studentDetails{
    private name:string;
    private rollno:number;  
    private subject1_marks:number;
    private subject2_marks:number;
    private subject3_marks:number;
    set _name(value:string){
        this.name=value;
     
    }
    get_name(){
        return this.name;
    }
     
    set _rollno(value:number){
        this.rollno=value;
     
    }
    get_rollno(){
        return this.rollno;
    }
    set _Subject1_marks(value:number){
        this.subject1_marks=value;
     
    }
    get_Subject1_marks(){
        return this.subject1_marks;
    }
    set _Subject2_marks(value:number){
        this.subject2_marks=value;
     
    }
    get_Subject2_marks(){
        return this.subject2_marks;
    }
    set _Subject3_marks(value:number){
        this.subject3_marks=value;
     
    }
    get_Subject3_marks(){
        return this.subject3_marks;
    }
     
     
    calculate(){
        let total_marks=this.subject1_marks+this.subject2_marks+this.subject3_marks
        let Average=(this.subject1_marks+this.subject2_marks+this.subject3_marks)/3;
     
        if(this.subject1_marks>=50 && this.subject2_marks>=50 && this.subject3_marks>=50)
    {
        if((this.subject1_marks+this.subject2_marks+this.subject3_marks)>=220){
            console.log("GRADE : A")
        }
        else if((this.subject1_marks+this.subject2_marks+this.subject3_marks)<220 &&(this.subject1_marks+this.subject2_marks+this.subject3_marks)>=150 ){
            console.log("GRADE : B")
        }
    }
    else{
        console.log("fail")
    }
        return`     Total:${total_marks}
         Average :${Average}`
    }
     
    }
    let st=new Student();
    st._name="hemanth";
    st._rollno=1;
    st._Subject1_marks=51;
    st._Subject2_marks=51;
    st._Subject3_marks=62;
    console.log(st.calculate());
     
     