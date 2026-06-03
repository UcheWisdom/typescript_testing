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
let sales = 123_456_789;
let course = "TypeScript";
let is_published = true;
//any type
let level;
level = 1;
level = "a beginner";
function render(document) {
    console.log(document);
}
//array 
let numbers = [1, 2, 3];
numbers.forEach(n => n.toString());
//tuple
//1, "Mosh"
let user = [1, "Mosh"];
//enums
// const small = 1;
// const medium = 2;
// const large = 3;
//PacalCase
var Size;
(function (Size) {
    Size[Size["Small"] = 1] = "Small";
    Size[Size["Medium"] = 2] = "Medium";
    Size[Size["Large"] = 3] = "Large";
})(Size || (Size = {}));
let mySize = Size.Large;
console.log(mySize);
//functions
function calculateTax(income, taxYear = 2022) {
    if (taxYear > 2020)
        return income * 1.2;
    return income * 1.3;
}
console.log(calculateTax(10_000));
let employee = {
    id: 1,
    name: "Mosh",
    retire: (date) => {
        console.log(date);
    }
};
function KgToLbs(weight) {
    //Narrowing
    if (typeof weight === "number")
        return weight * 2.20462;
    else
        return parseInt(weight) * 2.20462;
}
console.log(KgToLbs(10));
console.log(KgToLbs("10kg"));
let textBox = {
    drag: () => { },
    resize: () => { }
};
let quantity = 100;
let metric = "cm";
//nullable types
function greet(name) {
    if (name) {
        console.log(name.toUpperCase());
    }
    else {
        console.log("Hola!");
    }
}
greet("wisdom");
function getCustomer(id) {
    return id === 0 ? null : { birthday: new Date() };
}
let customer = getCustomer(1);
//if (customer !== null && customer !== undefined)
//we are making use of property access operator to access the birthday property of the customer object
console.log(customer?.birthday?.getFullYear());
export {};
