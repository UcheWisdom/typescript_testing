// function greet(name: string): string {
//     return `Hello, ${name}!`;
// }

// const message: string = greet("World");
// console.log(message);

// let age: number = 20;

//  if (age < 50)
//     age += 10;

//  console.log(age);

// premisive types
let sales: number = 123_456_789;
let course: string = "TypeScript";
let is_published: boolean = true;


//any type
let level;
level = 1;
level = "a beginner";

function render(document: any){
    console.log(document);
}


//array 

let numbers = [1, 2, 3];
numbers.forEach(n => n.toString());

//tuple
//1, "Mosh"
let user: [number, string] = [1, "Mosh"];

//enums
// const small = 1;
// const medium = 2;
// const large = 3;

//PacalCase
const enum Size { Small = 1, Medium, Large }
let mySize: Size = Size.Large;
console.log(mySize);

//functions
function calculateTax(income: number, taxYear: number = 2022): number {
    if (taxYear > 2020)
        return income * 1.2;
    return income * 1.3;
}

console.log(calculateTax(10_000));

//objects
//type aliases
type Employee = {
    readonly id: number,
    name: string
    retire: (date: Date) => void
}

let employee: Employee = {
    id: 1, 
    name: "Mosh",
    retire: (date: Date) => {
        console.log(date);
    }
 };


  
function KgToLbs(weight: number | string): number {
    //Narrowing
    if (typeof weight === "number")
        return weight * 2.20462;
    else
        return parseInt(weight) * 2.20462;
}

console.log(KgToLbs(10));
console.log(KgToLbs("10kg"));

//intersection types
type Draggable = {
    drag: () => void
}

type Resizable = {
    resize: () => void
}

type UIWidget = Draggable & Resizable;

let textBox: UIWidget = {   
    drag: () => {},
    resize: () => {}
};

//Literal Types
// Literal (exact, specific) type
type Quantity = 50 | 100;
let quantity: Quantity = 100;

type Metric = "cm" | "inch";
let metric: Metric = "cm";


//nullable types
function greet(name: string |null | undefined) {
    if (name) {
        console.log(name.toUpperCase());
    } else {
        console.log("Hola!");
    }
}

greet("wisdom")

//optional chaining
type Customer = {
    birthday?: Date
};

function getCustomer(id: number): Customer | null | undefined {
    return id === 0 ? null : { birthday: new Date() };
}

let customer = getCustomer(1);
//if (customer !== null && customer !== undefined)
//we are making use of property access operator to access the birthday property of the customer object
console.log(customer?.birthday?.getFullYear());

