var Student = /** @class */ (function () {
    function Student() {
    }
    Object.defineProperty(Student.prototype, "_name", {
        set: function (value) {
            this.name = value;
        },
        enumerable: false,
        configurable: true
    });
    Student.prototype.get_name = function () {
        return this.name;
    };
    Object.defineProperty(Student.prototype, "_rollno", {
        set: function (value) {
            this.rollno = value;
        },
        enumerable: false,
        configurable: true
    });
    Student.prototype.get_rollno = function () {
        return this.rollno;
    };
    Object.defineProperty(Student.prototype, "_Subject1_marks", {
        set: function (value) {
            this.subject1_marks = value;
        },
        enumerable: false,
        configurable: true
    });
    Student.prototype.get_Subject1_marks = function () {
        return this.subject1_marks;
    };
    Object.defineProperty(Student.prototype, "_Subject2_marks", {
        set: function (value) {
            this.subject2_marks = value;
        },
        enumerable: false,
        configurable: true
    });
    Student.prototype.get_Subject2_marks = function () {
        return this.subject2_marks;
    };
    Object.defineProperty(Student.prototype, "_Subject3_marks", {
        set: function (value) {
            this.subject3_marks = value;
        },
        enumerable: false,
        configurable: true
    });
    Student.prototype.get_Subject3_marks = function () {
        return this.subject3_marks;
    };
    Student.prototype.calculate = function () {
        var total_marks = this.subject1_marks + this.subject2_marks + this.subject3_marks;
        var Average = (this.subject1_marks + this.subject2_marks + this.subject3_marks) / 3;
        if (this.subject1_marks >= 50 && this.subject2_marks >= 50 && this.subject3_marks >= 50) {
            if ((this.subject1_marks + this.subject2_marks + this.subject3_marks) >= 220) {
                console.log("GRADE : A");
            }
            else if ((this.subject1_marks + this.subject2_marks + this.subject3_marks) < 220 && (this.subject1_marks + this.subject2_marks + this.subject3_marks) >= 150) {
                console.log("GRADE : B");
            }
        }
        else {
            console.log("fail");
        }
        return "     Total:".concat(total_marks, "\n         Average :").concat(Average);
    };
    return Student;
}());
var st = new Student();
st._name = "hemanth";
st._rollno = 1;
st._Subject1_marks = 51;
st._Subject2_marks = 51;
st._Subject3_marks = 62;
console.log(st.calculate());
