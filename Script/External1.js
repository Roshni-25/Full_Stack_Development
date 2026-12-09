
var a, b;

function input() {
    a = Number(prompt("Enter first number:"));
    b = Number(prompt("Enter second number:"));
}

function add() {
    document.write("Addition = " + (a + b));
}

function sub() {
    document.write("Subtraction = " + (a - b));
}

function mult() {
    document.write("Multiplication = " + (a * b));
}

function div() {
    if (b == 0) {
        document.write("Division by zero is not possible");
    }
    else {
        document.write("Division = " + (a / b));
    }
}
