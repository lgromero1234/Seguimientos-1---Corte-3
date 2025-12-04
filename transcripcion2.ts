//#1
function display() {
    console.log("Hello Typescript!");
}

display();

//#2
function Sum(x: number, y: number): number {
    return x + y;
}

Sum(2, 3);

//#3
let greeting = function() {
    console.log("Hello Typescript!");
};

greeting();

//#4
let Sum = function(x: number, y: number): number {
    return x + y;
};

Sum(2, 3);

//#5
function Greet(greeting: string, name: string): string {
    return greeting + " " + name + "!";
}

Greet("Hello", "Students");
Greet("Hi");
Greet("Hi", "Bill", "Gates");

//#6
function Greet(greeting: string, name?: string = "Guest"): string {
    return greeting + " " + name + "!";
} 

Greet("Hello", "Students");
Greet("Hi");
Greet("Hi", "Bill", "Gates");

//#7
function Greet(name: string, greeting: string = "Hello"): string {
    return greeting + " " + name + "!";
}

Greet("Ana");
Greet("Ana", "Hi");
Greet("Juan Jose");

//TYPESCRIPT FUNCIONES FLECHA

//#1
let sum = (x: number, y: number): number => {
    return x + y;
}

sum(10, 20);

//#2
let Print = () => console.log("Hello Typescript!");

Print();   

//TYPESCRIPT SOBRECARGA DE FUNCIONES

//#1
function Add(x: number, y: number): number;
function Add(x: string, y: string): string;