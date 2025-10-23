
const p={
    name:"Naina",
    age:14,
    greet(){
        console.log(`hello i am ${this.name} and age is ${this.age}`);
}
}
// ADDING NEW VALUE
p.adders='balaghat';
 
// DELETE VALUE
delete p.adders;


console.log(p);

const person={
    name:"n",
    lname:'d',
    emp:{
        empid:12,
        

    },
    g(){
            console.log("i am method");
        }
}

// methods

person.other=function(){
    console.log(`${this.name} is father of b`)
}
person.other();
person.g();
console.log(person.emp.empid);
