
// // Using an Object Literal

// let obj={
//     name:"jay",
//     age:23,
//     g(){
//         console.log(`${this.name} age is ${this.age}`);

//     }
// }

// console.log(obj);
// obj.g();

// //Using the new Keyword

// let person=new Object({
//     name:"koka",
//     age:23

// })
// console.log(person.age);



// // Using Object.create()

// let obj2=Object.create(obj);
// obj2.name="mona";
// obj2.age=23;
// console.log(obj2);

// Using Object.fromEntries()

// let fruits=[
//     ['apple','300'],['mango','200'],['graphes','100']
// ];
// let f=Object.fromEntries(fruits);
// console.log(f);
// console.log(fruits);

//Using an Object ConstructorUsing 

// function person(fname,lname){
//     this.fname=fname;
//     this.lname=lname;
//      this.g=function(){
//         console.log(`${this.fname} lname is  ${this.lname}`);
//     };
// }
// let p1=new person('Nidhi','Darwade');
// p1.g();



// Object.assign()

let person1={
    fname:"mona",
    age:23,
    p:2
}
let person2={
    fname:"mama",
    age:55,
    add:"ktg"
} 
let c=Object.assign(person1,person2);
console.log(person1);



