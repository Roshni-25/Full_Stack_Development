   function st_input() {
        var roll = prompt("Enter your roll no:");
        var name = prompt("Enter your name:");
        var subject1 = prompt("Enter your subject 1:");
        var marks1 = Number(prompt("Enter your marks 1:"));
        var subject2 = prompt("Enter your subject 2:");
        var marks2 = Number(prompt("Enter your marks 2:"));

        cal_marks(roll, name, subject1, marks1, subject2, marks2);
    }

    
    function cal_marks(roll, name, subject1, marks1, subject2, marks2) {

        var total = marks1 + marks2;
        var average = total / 2;
        var grade;

        if (average >= 75) {
            grade = "A+";
        }
        else if (average >= 60) {
            grade = "A";
        }
        else if (average >= 50) {
            grade = "B";
        }
        else if (average >= 35) {
            grade = "C";
        }
        else {
            grade = "Fail";
        }

        document.write("<h2>Student Details</h2>");
        document.write("Roll No: " + roll + "<br>");
        document.write("Name: " + name + "<br>");
        document.write(subject1 + " Marks: " + marks1 + "<br>");
        document.write(subject2 + " Marks: " + marks2 + "<br>");
        document.write("Total Marks: " + total + "<br>");
        document.write("Average: " + average + "<br>");
        document.write("Grade: " + grade);

    }